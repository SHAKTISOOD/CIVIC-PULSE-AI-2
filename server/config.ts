/**
 * Centralized server configuration, limits, model aliases, and runtime
 * environment validation for CivicPulse AI.
 *
 * Keeping all tunable constants and environment lookups in a single module
 * avoids magic numbers scattered across routes and gateways.
 */

/** Semantic version for the CivicPulse triage prompt & response contract. */
export const PROMPT_VERSION = '2.6.0';

/** Primary Gemini model alias with low-latency structured triage. */
export const PRIMARY_GEMINI_MODEL = 'gemini-4-hydrogen';

/** Fallback Gemini model when the primary model is unavailable for a key/region. */
export const FALLBACK_GEMINI_MODEL = 'gemini-2.5-flash';

/** Life-safety reminder included in emergency triage notices and fallbacks. */
export const EMERGENCY_REMINDER =
  'If there is immediate danger to life, maintain safe distance and contact emergency services (112 / 101 / 100 / 1912) immediately.';

/** Allowed MIME types for uploaded hazard images. */
export const ALLOWED_IMAGE_MIME_TYPES: ReadonlySet<string> = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

/** Upper input, JSON structure, output token, cache, retry, and timeout bounds. */
export const LIMITS = {
  MAX_TEXT_LENGTH: 4000,
  MAX_CITIZEN_NOTES_LENGTH: 1200,
  MAX_BASE64_LENGTH: 10 * 1024 * 1024, // ~7.5MB decoded image
  MAX_PARTS_PER_REQUEST: 4,
  MAX_OUTPUT_TOKENS: 1024,
  MAX_JSON_DEPTH: 6,
  MAX_JSON_KEYS: 80,
  MAX_CACHE_ENTRIES: 64,
  CACHE_TTL_MS: 5 * 60_000,
  MAX_ATTEMPTS_PER_MODEL: 2,
  BACKOFF_BASE_MS: 300,
  BACKOFF_CAP_MS: 2000,
  GEOCODE_TIMEOUT_MS: 5000,
} as const;

export interface RuntimeConfig {
  readonly geminiApiKey: string;
  readonly geminiConfigured: boolean;
  readonly isVertexExpress: boolean;
  readonly primaryModel: string;
  readonly fallbackModel: string;
  readonly enforceHttps: boolean;
  readonly nodeEnv: string;
  toJSON(): Record<string, unknown>;
}

/**
 * Resolves the configured Gemini/Vertex API key from server-side environment
 * variables only (never reads client-exposed `VITE_` variables).
 * Rejects empty strings, placeholder values, and keys containing whitespace.
 */
export function resolveGeminiApiKey(env: NodeJS.ProcessEnv = process.env): string {
  const candidates = [
    env.GEMINI_API_KEY,
    env.GOOGLE_API_KEY,
    env.GOOGLE_GEMINI_API_KEY,
    env.GOOGLE_AI_API_KEY,
    env.GEMINI_API,
    env.API_KEY,
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const cleaned = raw.trim().replace(/^["']|["']$/g, '').trim();
    if (cleaned && cleaned !== 'MY_GEMINI_API_KEY' && !/\s/.test(cleaned)) {
      return cleaned;
    }
  }
  return '';
}

/** Detects Vertex AI Express API keys prefixed with `AQ.`. */
export function isVertexExpressKey(apiKey: string): boolean {
  return apiKey.startsWith('AQ.');
}

/** Returns true when a valid server-side Gemini API key is configured. */
export function isGeminiConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return resolveGeminiApiKey(env).length > 0;
}

/**
 * Builds a validated snapshot of runtime server configuration whose `toJSON()`
 * representation always redacts the raw API key so accidental logging cannot leak it.
 */
export function loadRuntimeConfig(env: NodeJS.ProcessEnv = process.env): RuntimeConfig {
  const geminiApiKey = resolveGeminiApiKey(env);
  const config: RuntimeConfig = {
    geminiApiKey,
    geminiConfigured: geminiApiKey.length > 0,
    isVertexExpress: isVertexExpressKey(geminiApiKey),
    primaryModel: PRIMARY_GEMINI_MODEL,
    fallbackModel: FALLBACK_GEMINI_MODEL,
    enforceHttps: env.ENFORCE_HTTPS === 'true',
    nodeEnv: env.NODE_ENV ?? 'development',
    toJSON() {
      return {
        geminiApiKey: geminiApiKey ? '[REDACTED]' : '',
        geminiConfigured: this.geminiConfigured,
        isVertexExpress: this.isVertexExpress,
        primaryModel: this.primaryModel,
        fallbackModel: this.fallbackModel,
        enforceHttps: this.enforceHttps,
        nodeEnv: this.nodeEnv,
      };
    },
  };
  return config;
}
