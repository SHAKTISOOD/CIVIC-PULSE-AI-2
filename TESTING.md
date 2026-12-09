# Testing & Verification Guide

CivicPulse AI uses **Node 22's built-in test runner (`node:test`)** executed via `tsx` so the entire test suite runs natively in TypeScript with **zero additional test-framework dependencies**, **zero real Gemini API calls**, and **zero mutations to production databases**.

## Quick Commands

```bash
# Run all automated tests (unit, integration, boundary, adversarial & contract)
npm test

# Run all tests with Node V8 coverage report AND hard >= 85% line coverage gate
npm run test:coverage

# TypeScript strict static check
npm run lint

# Production Vite build check
npm run build
```

## Coverage & Quality Thresholds

| Metric | Gate / Target | Current Verified Result |
| --- | --- | --- |
| Test pass rate | 100% (0 skipped, 0 failures) | **76 / 76 passing (100%)** |
| Overall line coverage | **≥ 90% hard CI gate** (`--test-coverage-lines=90`) | **90.15%** |
| Overall branch coverage | **≥ 85% hard CI gate** (`--test-coverage-branches=85`) | **85.03%** |
| Overall function coverage | ≥ 85% | **91.94%** |
| Core parsing / security / prompt modules | ≥ 90% lines | **`parsing.ts` 98.17%, `security.ts` 97.29%, `prompts.ts` 95.27%** |
| Full suite runtime | < 10 s | **~5.5 s** |

## Test Suite Architecture

| File | Scope & What It Verifies |
| --- | --- |
| `tests/geminiGateway.test.ts` | `server/gemini.ts`, `server/prompts.ts`, `server/parsing.ts`, `server/fallback.ts`, `server/config.ts`, `server/errors.ts` via `FakeGeminiGateway`: happy path, JSON schema contract, partial/extra-field stripping, markdown/prose JSON repair, 404 model fallback (`gemini-4-hydrogen` → `gemini-2.5-flash`), 429 retry with bounded exponential jitter, `safety_block` (422, not retried), `timeout` (504), safe error status mapping (401/429/502/503) with zero secret leaks, injectable-clock LRU TTL cache expiration & 64-entry cap, Unicode NFC + zero-width/bidi stripping, and deterministic rule-based fallback |
| `tests/apiRoutes.test.ts` | Live ephemeral-port HTTP integration & smoke tests against `createApiApp()` and `registerAdminRoutes()` with isolated in-memory repo: `/api/tickets`, `/api/departments`, `/api/geocode`, `/api/gemini/status`, `/api/gemini` (200/422/429/504), full Admin Command Access RBAC lifecycle (`status`, `claim`, `login`, `state`, `tickets/override`, `officers`, `departments`, `audit`, `logout`, every 401 & 400 branch), DB outage 503/500 resilience, OWASP headers, CORS 403 rejection, malformed JSON 400, prototype pollution 400, and JSON 404 |
| `tests/boundariesAndDecisions.test.ts` | Parametrised boundary-value tests (coordinates `[-90..90]`, `[-180..180]`, `NaN`, `Infinity`; severity/confidence clamping; 1200-char notes limit; raster vs SVG & oversized photos; gauge offset; SLA L1–L4 escalation thresholds; Haversine distance), 8 realistic civic triage scenarios, trilingual grievance letters, and a 500-iteration efficiency micro-benchmark (< 50 ms budget) |
| `tests/adversarial.test.ts` | 30-class adversarial security corpus covering prompt injection, jailbreak, delimiter breakout (`</citizen_report>`), system prompt extraction, XSS (`<script>`, `<img>`, `<svg>`, `javascript:`, `data:`), SQLi, shell/template injection, CSV/TSV formula injection (`=`, `+`, `-`, `@`), CRLF log injection, path traversal, SSRF URLs, null bytes, RTL bidi overrides, zero-width obfuscation, prototype pollution, and recursive log redaction |
| `tests/accessibilityAndContract.test.ts` | WCAG 2.2 AA structural contract checks (`lang`, `viewport`, single `<h1>`, landmarks, skip link `#main-content`, `:focus-visible`, `scope="col"`, `aria-describedby`, `aria-invalid`, `aria-live`, `role="alert"`, `aria-busy`, `prefers-reduced-motion`, `prefers-contrast: more`, Dark Mode, Large Text, SRI hashes), automated relative-luminance contrast-ratio math (≥ 4.5:1 text / ≥ 3.0:1 UI), `tests/fixtures/adversarial.json` corpus validation, 8-attempt admin brute-force lockout (`429`), rate-limiter `Retry-After`, and `NeonDataApiStore` REST transport + SSRF guard |
| `server/serverLogic.test.ts` | Core server unit tests for `buildSdkParts`, `normalizeTriageResult`, `TicketStore`, `AdminAuthManager` (first-run claim + stateless env tokens), and `resolveGeminiApiKey` |
| `server/neonStore.test.ts` | `PersistentTicketRepository` fallback and Neon Data API URL allowlist validation |
| `server/security.test.ts` | Unit tests for `stripControlChars`, `hasDangerousKeys`, `parseAllowedOrigins`, `isOriginAllowed`, `buildCspHeader`, and `redactSensitiveData` |
| `src/lib/civicLogic.test.ts` | Client smart triage, escalation, duplicate detection, metrics, and collision-safe ticket ID tests |
| `src/lib/useMotionEffects.test.ts` | Reduced-motion detection and easing math tests |

## Mocking Strategy

- **Gemini API**: Tests inject `FakeGeminiGateway` (`tests/helpers/fakeGeminiGateway.ts`) — supporting `ok`, `error`, `blocked` (`safety_block`), `timeout`, and `failNThenSucceed` — along with `noopSleep`, `clockFn`, and `randomFn`. Real API keys are never required to run `npm test`.
- **Database**: HTTP route tests spin up an isolated `PersistentTicketRepository` in memory mode (or a failing stub to assert 503/500 resilience) so production Neon rows are never touched.
- **Neon REST Transport**: `NeonDataApiStore` accepts an injected `fetchImpl` for deterministic offline REST testing.

## Adding a New Test Case (Copy-Paste Template)

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { runCivicTriageWithGemini, resetGeminiCacheForTests } from '../server/gemini.ts';
import { FakeGeminiGateway, noopSleep } from './helpers/fakeGeminiGateway.ts';
import { VALID_GEMINI_TRIAGE_JSON } from './fixtures/scenarios.ts';

test('my new scenario: describes the expected contract', async () => {
  resetGeminiCacheForTests();
  const gateway = new FakeGeminiGateway([{ type: 'ok', text: VALID_GEMINI_TRIAGE_JSON }]);

  const { result, model } = await runCivicTriageWithGemini(
    { notes: 'Describe a realistic civic hazard here', city: 'New Delhi', ward: 'Ward 5' },
    { gateway, sleepFn: noopSleep, bypassCache: true }
  );

  assert.equal(model, 'gemini-4-hydrogen');
  assert.equal(result.is_valid_civic_issue, true);
  assert.ok(result.severity >= 1 && result.severity <= 100);
});
```
