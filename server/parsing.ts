/**
 * Pure input normalization, JSON extraction/repair, and output sanitization
 * helpers for CivicPulse AI structured triage responses.
 */
import { LIMITS } from './config.ts';

export type HazardCategory = 'Road' | 'Electrical' | 'Drainage' | 'Sanitation';
export type SeverityTier = 'CRITICAL' | 'HIGH' | 'MODERATE';

export interface TriageResult {
  is_valid_civic_issue: boolean;
  rejection_reason: string;
  category: HazardCategory;
  sub_category: string;
  severity: number;
  tier: SeverityTier;
  confidence: number;
  department: string;
  SLA: string;
  root_cause: string;
  safety_risks: string[];
  recommended_fix: string;
  resources: string[];
  estimated_cost_inr: number;
  affected_people_estimate: number;
  score_factors: string;
  linked_hazards: string[];
}

/**
 * Removes ASCII control characters, zero-width spaces, Unicode bidi overrides,
 * and BOM characters while explicitly PRESERVING ZWNJ (`\u200C`) and ZWJ (`\u200D`)
 * required for authentic Hindi (Devanagari) and Punjabi (Gurmukhi) script rendering.
 */
export function stripZeroWidthAndBidi(value: string): string {
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '');
}

/**
 * Normalizes untrusted citizen input using Unicode NFC, converts CRLF/CR to LF,
 * strips control/bidi characters (preserving Hindi/Punjabi ZWJ & ZWNJ), and
 * enforces an upper length bound.
 */
export function normalizeCitizenText(
  value: unknown,
  maxLength: number = LIMITS.MAX_TEXT_LENGTH
): string {
  if (typeof value !== 'string') return '';
  const normalizedNewlines = value.replace(/\r\n?/g, '\n');
  return stripZeroWidthAndBidi(normalizedNewlines.normalize('NFC')).trim().slice(0, maxLength);
}

/**
 * Strips raw HTML tags, dangerous URI schemes, and control/bidi characters from
 * model-generated text so untrusted AI output cannot inject markup or scripts.
 */
export function sanitizeModelText(value: unknown, fallback: string, maxLength: number): string {
  const raw = String(value ?? '').trim();
  if (!raw) return fallback;
  const cleaned = stripZeroWidthAndBidi(raw.normalize('NFC'))
    // Strip HTML tags
    .replace(/<[^>]*>/g, '')
    // Neutralize scriptable URI schemes
    .replace(/\b(?:javascript|vbscript|data)\s*:/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  return (cleaned || fallback).slice(0, maxLength);
}

/**
 * Parses a JSON object from Gemini output, safely stripping optional Markdown
 * code fences or leading/trailing prose when the model wraps JSON.
 */
export function parseOrRepairJson(rawText: string): Record<string, unknown> | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const tryParse = (candidate: string): Record<string, unknown> | null => {
    try {
      const parsed = JSON.parse(candidate) as unknown;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
    return null;
  };

  const direct = tryParse(trimmed);
  if (direct) return direct;

  // Strip ```json ... ``` or ``` ... ``` fences
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    const fromFence = tryParse(fenceMatch[1].trim());
    if (fromFence) return fromFence;
  }

  // Extract outermost JSON object braces
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return tryParse(trimmed.slice(firstBrace, lastBrace + 1));
  }
  return null;
}

const VALID_CATEGORIES: readonly HazardCategory[] = [
  'Road',
  'Electrical',
  'Drainage',
  'Sanitation',
];

function sanitizeStringArray(val: unknown, fallback: string[], maxItems = 4): string[] {
  if (!Array.isArray(val)) return fallback;
  const cleaned = val
    .map((item) => sanitizeModelText(item, '', 220))
    .filter(Boolean)
    .slice(0, maxItems);
  return cleaned.length > 0 ? cleaned : fallback;
}

/** Strictly coerces numeric fields while rejecting booleans (`true`/`false` are not numbers). */
function parseStrictNumber(value: unknown): number {
  if (typeof value === 'boolean' || value === null || value === undefined || value === '') {
    return Number.NaN;
  }
  return Number(value);
}

/**
 * Normalizes, clamps, and sanitizes raw model JSON into a guaranteed-valid
 * `TriageResult` matching the CivicPulse contract. Any unexpected extra fields
 * returned by the model are automatically dropped.
 */
export function normalizeTriageResult(raw: Record<string, unknown>): TriageResult {
  const rawCat = String(raw.category ?? 'Road');
  const category = (VALID_CATEGORIES.find((c) => c.toLowerCase() === rawCat.toLowerCase()) ??
    'Road') as HazardCategory;

  const numSeverity = parseStrictNumber(raw.severity);
  const severity = Math.min(
    100,
    Math.max(1, Math.round(Number.isFinite(numSeverity) && numSeverity !== 0 ? numSeverity : 65))
  );
  const numConf = parseStrictNumber(raw.confidence);
  const confidence = Math.min(
    100,
    Math.max(1, Math.round(Number.isFinite(numConf) && numConf !== 0 ? numConf : 85))
  );

  const derivedTier: SeverityTier =
    severity >= 85 ? 'CRITICAL' : severity >= 70 ? 'HIGH' : 'MODERATE';
  const rawTier = String(raw.tier ?? derivedTier).toUpperCase();
  const tier: SeverityTier =
    rawTier === 'CRITICAL' || rawTier === 'HIGH' || rawTier === 'MODERATE'
      ? rawTier
      : derivedTier;

  const numCost = parseStrictNumber(raw.estimated_cost_inr);
  const estimatedCost =
    Number.isFinite(numCost) && numCost > 0
      ? Math.min(100_000_000, Math.max(500, Math.round(numCost)))
      : 12000;

  const numAffected = parseStrictNumber(raw.affected_people_estimate);
  const affectedPeople =
    Number.isFinite(numAffected) && numAffected > 0
      ? Math.min(1_000_000, Math.max(10, Math.round(numAffected)))
      : 200;

  return {
    is_valid_civic_issue: raw.is_valid_civic_issue !== false,
    rejection_reason: sanitizeModelText(raw.rejection_reason, '', 260),
    category,
    sub_category: sanitizeModelText(raw.sub_category, 'Civic Infrastructure Hazard', 120),
    severity,
    tier,
    confidence,
    department: sanitizeModelText(raw.department, 'Public Works Department (PWD)', 120),
    SLA: sanitizeModelText(raw.SLA, '24 – 48 Hours', 60),
    root_cause: sanitizeModelText(
      raw.root_cause,
      'Infrastructure wear or utility damage requiring field inspection.',
      350
    ),
    safety_risks: sanitizeStringArray(raw.safety_risks, [
      'Potential hazard to pedestrians and local commuters.',
    ]),
    recommended_fix: sanitizeModelText(
      raw.recommended_fix,
      'Dispatch municipal field inspection crew for remediation.',
      350
    ),
    resources: sanitizeStringArray(raw.resources, [
      '1 Municipal Field Crew',
      'Standard Repair Kit',
      'Within SLA Window',
    ]),
    estimated_cost_inr: estimatedCost,
    affected_people_estimate: affectedPeople,
    score_factors: sanitizeModelText(
      raw.score_factors,
      'Hazard Severity • Local Commuter Exposure • Public Safety Risk',
      260
    ),
    linked_hazards: Array.isArray(raw.linked_hazards)
      ? raw.linked_hazards
          .map((item) => sanitizeModelText(item, '', 120))
          .filter(Boolean)
          .slice(0, 3)
      : [],
  };
}
