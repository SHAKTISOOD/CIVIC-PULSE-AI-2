/**
 * Server-side Gemini triage gateway for CivicPulse AI.
 *
 * Responsibilities:
 * - Reuses a singleton GoogleGenAI client per API key to avoid per-request overhead.
 * - Caches identical triage requests in a bounded LRU TTL cache (64 entries, 5 min)
 *   with injectable clock for deterministic expiration testing.
 * - Handles model fallback, bounded exponential backoff + jitter, safety-block
 *   detection, typed error mapping, and optional deterministic fallback.
 * - Re-exports parsing, config, and fallback utilities so callers have a clean facade.
 */
import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  FALLBACK_GEMINI_MODEL,
  LIMITS,
  PRIMARY_GEMINI_MODEL,
  isGeminiConfigured,
  isVertexExpressKey,
  resolveGeminiApiKey,
} from './config.ts';
import {
  ConfigError,
  GatewayAuthError,
  GatewayRateLimitedError,
  GatewaySafetyBlockedError,
  GatewayTimeoutError,
  GatewayUnavailableError,
  ParsingError,
  ValidationError,
} from './errors.ts';
import { buildRuleBasedFallbackTriage } from './fallback.ts';
import {
  normalizeCitizenText,
  normalizeTriageResult,
  parseOrRepairJson,
  sanitizeModelText,
  type HazardCategory,
  type SeverityTier,
  type TriageResult,
} from './parsing.ts';
import {
  TRIAGE_RESPONSE_SCHEMA,
  TRIAGE_SYSTEM_INSTRUCTION,
  buildUntrustedCitizenPrompt,
} from './prompts.ts';

export {
  buildRuleBasedFallbackTriage,
  isGeminiConfigured,
  isVertexExpressKey,
  normalizeTriageResult,
  parseOrRepairJson,
  resolveGeminiApiKey,
  sanitizeModelText,
  type HazardCategory,
  type SeverityTier,
  type TriageResult,
};

export interface IncomingGeminiPart {
  text?: string;
  inline_data?: { mime_type?: string; data?: string };
  inlineData?: { mimeType?: string; data?: string };
}

export interface TriageRequestInput {
  parts?: IncomingGeminiPart[];
  notes?: string;
  city?: string;
  ward?: string;
  lat?: number;
  lng?: number;
}

export type SdkPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } };

/** Minimal gateway contract enabling deterministic testing without live API calls. */
export interface GeminiGateway {
  generateContent(params: {
    model: string;
    parts: SdkPart[];
    systemInstruction: string;
    responseSchema: typeof TRIAGE_RESPONSE_SCHEMA;
    useLowThinking: boolean;
  }): Promise<{ text?: string; blocked?: boolean; blockReason?: string }>;
}

/** Optional runtime overrides used by tests and fallback-aware callers. */
export interface TriageExecutionOptions {
  gateway?: GeminiGateway;
  sleepFn?: (ms: number) => Promise<void>;
  clockFn?: () => number;
  randomFn?: () => number;
  bypassCache?: boolean;
  fallbackOnError?: boolean;
}

interface CacheEntry {
  result: TriageResult;
  model: string;
  expiresAt: number;
}

const triageCache = new Map<string, CacheEntry>();
let cachedClientKey = '';
let cachedClientInstance: GoogleGenAI | null = null;

/** Clears the in-memory triage cache (intended for unit tests). */
export function resetGeminiCacheForTests(): void {
  triageCache.clear();
}

/** Returns the current number of active entries in the triage cache. */
export function getGeminiCacheSize(): number {
  return triageCache.size;
}

function getSingletonGeminiClient(): GoogleGenAI | null {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    cachedClientKey = '';
    cachedClientInstance = null;
    return null;
  }
  if (cachedClientInstance && cachedClientKey === apiKey) {
    return cachedClientInstance;
  }
  cachedClientKey = apiKey;
  cachedClientInstance = new GoogleGenAI({
    apiKey,
    ...(isVertexExpressKey(apiKey) ? { vertexai: true } : {}),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  return cachedClientInstance;
}

function createSdkGateway(ai: GoogleGenAI): GeminiGateway {
  return {
    async generateContent({ model, parts, systemInstruction, responseSchema, useLowThinking }) {
      const config: Record<string, unknown> = {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema,
        maxOutputTokens: LIMITS.MAX_OUTPUT_TOKENS,
      };
      if (useLowThinking) {
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
      }
      const response = await ai.models.generateContent({
        model,
        contents: { parts },
        config,
      });
      const promptBlock = (
        response as { promptFeedback?: { blockReason?: string } }
      ).promptFeedback?.blockReason;
      return {
        text: response.text,
        blocked: Boolean(promptBlock),
        blockReason: promptBlock,
      };
    },
  };
}

/**
 * Validates and converts incoming client parts into strict `@google/genai` SDK
 * parts, enforcing MIME allowlists, base64 format checks, Unicode NFC, and XML delimiters.
 */
export function buildSdkParts(input: TriageRequestInput): SdkPart[] {
  const city = normalizeCitizenText(input.city ?? 'Detected Municipality', 120) || 'Detected Municipality';
  const ward = normalizeCitizenText(input.ward ?? 'Local Ward', 120) || 'Local Ward';
  const lat = Number.isFinite(input.lat) ? Number(input.lat).toFixed(5) : '0.00000';
  const lng = Number.isFinite(input.lng) ? Number(input.lng).toFixed(5) : '0.00000';
  const extraNotes = normalizeCitizenText(input.notes ?? '', LIMITS.MAX_TEXT_LENGTH);

  const sdkParts: SdkPart[] = [];
  const incomingParts = Array.isArray(input.parts)
    ? input.parts.slice(0, LIMITS.MAX_PARTS_PER_REQUEST)
    : [];
  let hasImage = false;
  let hasUserText = false;

  for (const part of incomingParts) {
    if (!part || typeof part !== 'object') continue;
    if (typeof part.text === 'string') {
      const normalized = normalizeCitizenText(part.text, LIMITS.MAX_TEXT_LENGTH);
      if (normalized) {
        sdkParts.push({ text: normalized });
        hasUserText = true;
      }
    }
    const inline = part.inlineData ?? part.inline_data;
    if (inline && typeof inline === 'object') {
      const mimeType = String(
        ('mimeType' in inline ? inline.mimeType : undefined) ??
          ('mime_type' in inline ? inline.mime_type : undefined) ??
          ''
      ).toLowerCase();
      const data = String(inline.data ?? '').trim();
      // SECURITY: Validate base64 alphabet in addition to MIME allowlist and size cap
      if (
        ALLOWED_IMAGE_MIME_TYPES.has(mimeType) &&
        data.length > 0 &&
        data.length <= LIMITS.MAX_BASE64_LENGTH &&
        /^[A-Za-z0-9+/=]+$/.test(data)
      ) {
        sdkParts.push({ inlineData: { mimeType, data } });
        hasImage = true;
      }
    }
  }

  if (!hasUserText) {
    sdkParts.unshift({
      text: buildUntrustedCitizenPrompt({ ward, city, lat, lng, notes: extraNotes, hasImage }),
    });
  }
  return sdkParts;
}

function computeCacheKey(parts: SdkPart[]): string {
  const hash = crypto.createHash('sha256');
  for (const part of parts) {
    if ('text' in part) {
      hash.update(`T:${part.text}\0`);
    } else {
      hash.update(`I:${part.inlineData.mimeType}:${part.inlineData.data.length}:`);
      hash.update(part.inlineData.data);
      hash.update('\0');
    }
  }
  return hash.digest('hex');
}

function readCache(key: string, now: number): { result: TriageResult; model: string } | null {
  const entry = triageCache.get(key);
  if (!entry) return null;
  if (now > entry.expiresAt) {
    triageCache.delete(key);
    return null;
  }
  triageCache.delete(key);
  triageCache.set(key, entry);
  return { result: entry.result, model: entry.model };
}

function writeCache(key: string, result: TriageResult, model: string, now: number): void {
  if (triageCache.size >= LIMITS.MAX_CACHE_ENTRIES) {
    const oldestKey = triageCache.keys().next().value;
    if (oldestKey) triageCache.delete(oldestKey);
  }
  triageCache.set(key, { result, model, expiresAt: now + LIMITS.CACHE_TTL_MS });
}

/** Computes bounded exponential backoff with jitter for transient retries. */
export function computeBackoffMs(attempt: number, randomFn: () => number = Math.random): number {
  const exp = LIMITS.BACKOFF_BASE_MS * Math.pow(2, attempt);
  const jitter = Math.round(Math.max(0, Math.min(1, randomFn())) * LIMITS.BACKOFF_BASE_MS);
  return Math.min(LIMITS.BACKOFF_CAP_MS, exp + jitter);
}

function mapGatewayError(lastError: unknown): Error {
  if (lastError instanceof GatewaySafetyBlockedError) {
    return lastError;
  }
  const message =
    lastError instanceof Error ? lastError.message : 'Upstream Gemini API request failed.';
  if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED|403/i.test(message)) {
    return new GatewayAuthError(lastError);
  }
  if (/RESOURCE_EXHAUSTED|429/i.test(message)) {
    return new GatewayRateLimitedError(lastError);
  }
  if (/ETIMEDOUT|TIMEOUT|AbortError|timed out/i.test(message)) {
    return new GatewayTimeoutError(lastError);
  }
  return new GatewayUnavailableError(lastError);
}

/**
 * Executes structured civic hazard triage through Gemini with model fallback,
 * bounded retry/backoff+jitter, LRU TTL caching, and output sanitization.
 */
export async function runCivicTriageWithGemini(
  input: TriageRequestInput,
  options: TriageExecutionOptions = {}
): Promise<{ result: TriageResult; model: string; cached?: boolean }> {
  let gateway = options.gateway;
  if (!gateway) {
    const ai = getSingletonGeminiClient();
    if (!ai) {
      if (options.fallbackOnError) {
        return { result: buildRuleBasedFallbackTriage(input), model: 'rule-based-fallback' };
      }
      throw new ConfigError(
        'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in your hosting Environment Variables (e.g. Vercel Project Settings > Environment Variables or AI Studio Settings > Secrets) and redeploy.'
      );
    }
    gateway = createSdkGateway(ai);
  }

  const sdkParts = buildSdkParts(input);
  if (sdkParts.length === 0) {
    throw new ValidationError('Please provide a hazard image or text description to analyze.');
  }

  const clockFn = options.clockFn ?? Date.now;
  const cacheKey = computeCacheKey(sdkParts);
  if (!options.bypassCache) {
    const hit = readCache(cacheKey, clockFn());
    if (hit) return { ...hit, cached: true };
  }

  const sleepFn = options.sleepFn ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)));
  const randomFn = options.randomFn ?? Math.random;
  let lastError: unknown;

  for (const modelName of [PRIMARY_GEMINI_MODEL, FALLBACK_GEMINI_MODEL]) {
    let shouldTryNextModel = false;
    for (let attempt = 0; attempt < LIMITS.MAX_ATTEMPTS_PER_MODEL; attempt++) {
      try {
        const response = await gateway.generateContent({
          model: modelName,
          parts: sdkParts,
          systemInstruction: TRIAGE_SYSTEM_INSTRUCTION,
          responseSchema: TRIAGE_RESPONSE_SCHEMA,
          useLowThinking: modelName === PRIMARY_GEMINI_MODEL,
        });
        if (response.blocked) {
          throw new GatewaySafetyBlockedError(response.blockReason);
        }
        const rawText = (response.text ?? '').trim();
        if (!rawText) throw new ParsingError('Gemini returned an empty response.');
        const parsed = parseOrRepairJson(rawText);
        if (!parsed) throw new ParsingError('Gemini returned malformed JSON.');

        const normalized = normalizeTriageResult(parsed);
        if (!options.bypassCache) {
          writeCache(cacheKey, normalized, modelName, clockFn());
        }
        return { result: normalized, model: modelName, cached: false };
      } catch (error) {
        lastError = error;
        if (error instanceof GatewaySafetyBlockedError) {
          break;
        }
        const status =
          typeof error === 'object' && error !== null && 'status' in error
            ? Number((error as { status?: number }).status)
            : 500;
        const msg = error instanceof Error ? error.message : '';
        if (status === 404 || /NOT_FOUND|is not found for API version|model.*not found/i.test(msg)) {
          shouldTryNextModel = true;
          break;
        }
        if ((status === 429 || status >= 500 || /TIMEOUT|ETIMEDOUT|timed out/i.test(msg)) &&
            attempt + 1 < LIMITS.MAX_ATTEMPTS_PER_MODEL) {
          await sleepFn(computeBackoffMs(attempt, randomFn));
          continue;
        }
        break;
      }
    }
    if (!shouldTryNextModel) break;
  }

  if (options.fallbackOnError) {
    return { result: buildRuleBasedFallbackTriage(input), model: 'rule-based-fallback' };
  }
  throw mapGatewayError(lastError);
}
