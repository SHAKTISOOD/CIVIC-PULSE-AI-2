/**
 * Threat-ID mapped security, Unicode, input-structure, header, error-handler,
 * and WCAG 2.2 AA regression tests for CivicPulse AI.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { LIMITS, loadRuntimeConfig, resolveGeminiApiKey } from '../server/config.ts';
import { createApiApp } from '../server/createApiApp.ts';
import { normalizeCitizenText, normalizeTriageResult } from '../server/parsing.ts';
import {
  createRateLimiter,
  jsonErrorHandler,
  validateJsonStructure,
} from '../server/security.ts';
import { FakeGeminiGateway, noopSleep } from './helpers/fakeGeminiGateway.ts';
import { VALID_GEMINI_TRIAGE_JSON } from './fixtures/scenarios.ts';

test('[SEC-3] config: ignores VITE_ client vars, rejects whitespace keys, and redacts secret in JSON serialization', () => {
  assert.equal(resolveGeminiApiKey({ VITE_GEMINI_API_KEY: 'AIzaShouldNeverBeReadFromVite' }), '');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: 'AIza bad whitespace key' }), '');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: '  "AIzaCleanServerKey123"  ' }), 'AIzaCleanServerKey123');

  const cfg = loadRuntimeConfig({ GEMINI_API_KEY: 'AIzaSuperSecret987654321' });
  const serialized = JSON.stringify(cfg);
  assert.ok(!serialized.includes('AIzaSuperSecret987654321'), 'Serialized config must never leak raw API key');
  assert.ok(serialized.includes('[REDACTED]'));
});

test('[SEC-4] Unicode & multilingual: preserves Hindi/Punjabi ZWJ & ZWNJ, normalizes CRLF, strips bidi/control chars', () => {
  // Devanagari conjunct with ZWJ (\u200D) and ZWNJ (\u200C) + Punjabi Gurmukhi text
  const hindiWithJoiners = 'सड़क\u200D पर\u200C गड्ढा\r\nऔर बिजली का तार';
  const punjabiSample = 'ਸੜਕ ਉੱਤੇ ਡੂੰਘਾ ਟੋਆ ਅਤੇ ਪਾਣੀ ਭਰਿਆ ਹੋਇਆ ਹੈ';

  const cleanHindi = normalizeCitizenText(hindiWithJoiners);
  assert.ok(cleanHindi.includes('\u200D'), 'ZWJ must be preserved for Indic conjuncts');
  assert.ok(cleanHindi.includes('\u200C'), 'ZWNJ must be preserved for Indic rendering');
  assert.ok(!cleanHindi.includes('\r'), 'CRLF must normalize to LF');
  assert.ok(cleanHindi.includes('\n'));

  assert.equal(normalizeCitizenText(punjabiSample), punjabiSample.normalize('NFC'));

  // Bidi overrides, zero-width space, BOM, and control chars must still be stripped
  const obfuscated = 'Wire\u200B\u202E\u2066\uFEFF\u0007 hazard';
  assert.equal(normalizeCitizenText(obfuscated), 'Wire hazard');
});

test('[SEC-4] strict numeric parsing: booleans are never coerced into numeric severity/confidence/cost', () => {
  const result = normalizeTriageResult({
    category: 'Road',
    severity: true,
    confidence: false,
    estimated_cost_inr: true,
    affected_people_estimate: false,
  });

  // Must fall back to safe defaults instead of coercing true->1 or false->0
  assert.equal(result.severity, 65);
  assert.equal(result.confidence, 85);
  assert.equal(result.estimated_cost_inr, 12000);
  assert.equal(result.affected_people_estimate, 200);
});

test('[SEC-4] JSON structure guard: blocks excessive depth, key bombs, oversized arrays, and prototype pollution', () => {
  // Deeply nested object (depth 8 > MAX_JSON_DEPTH=6)
  let deep: Record<string, unknown> = { leaf: true };
  for (let i = 0; i < 8; i++) deep = { nested: deep };
  const depthRes = validateJsonStructure(deep);
  assert.equal(depthRes.ok, false);

  // Key bomb (> MAX_JSON_KEYS=80)
  const keyBomb: Record<string, number> = {};
  for (let i = 0; i < LIMITS.MAX_JSON_KEYS + 5; i++) keyBomb[`k${i}`] = i;
  const keyRes = validateJsonStructure(keyBomb);
  assert.equal(keyRes.ok, false);

  // Oversized array
  const bigArr = { items: new Array(LIMITS.MAX_JSON_KEYS + 2).fill(1) };
  assert.equal(validateJsonStructure(bigArr).ok, false);

  // Valid nested ticket structure passes
  assert.equal(validateJsonStructure({ ticket: { id: 'CP-1', tags: ['a', 'b'] } }).ok, true);
});

test('[SEC-5/SEC-7] HTTP route guards: /api/health, X-Request-Id, CORP, no-store, over-long notes 400, depth-bomb 400', async () => {
  const gateway = new FakeGeminiGateway([{ type: 'ok', text: VALID_GEMINI_TRIAGE_JSON }]);
  const app = createApiApp({ geminiOptions: { gateway, sleepFn: noopSleep, bypassCache: true } });
  const server = await new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  try {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.ok(health.headers.get('x-request-id'), 'Must emit X-Request-Id header');
    assert.equal(health.headers.get('cross-origin-resource-policy'), 'same-origin');
    assert.ok(health.headers.get('cache-control')?.includes('no-store'));
    assert.deepEqual(await health.json(), { ok: true, status: 'healthy' });

    // Over-long citizen notes (> 4000 chars) rejected cleanly with 400 without calling Gemini or echoing payload
    const secretMarker = 'UNIQUE_SHOULD_NOT_BE_ECHOED';
    const overLongRes = await fetch(`${baseUrl}/api/gemini`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes: secretMarker + 'a'.repeat(LIMITS.MAX_TEXT_LENGTH + 50) }),
    });
    assert.equal(overLongRes.status, 400);
    const overLongBody = (await overLongRes.json()) as { ok: boolean; error: string };
    assert.equal(overLongBody.ok, false);
    assert.ok(!overLongBody.error.includes(secretMarker), 'Error message must never echo user input');
    assert.equal(gateway.calls.length, 0, 'Over-long request must be rejected before calling Gemini');

    // Deeply nested JSON DoS payload rejected with 400
    let deep: Record<string, unknown> = { x: 1 };
    for (let i = 0; i < 9; i++) deep = { a: deep };
    const deepRes = await fetch(`${baseUrl}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(deep),
    });
    assert.equal(deepRes.status, 400);

    // Non-object JSON array root rejected with 400
    const arrRes = await fetch(`${baseUrl}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '[1, 2, 3]',
    });
    assert.equal(arrRes.status, 400);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
  }
});

test('[SEC-7] jsonErrorHandler maps 413, 415, 405, 400, and generic 500 with requestId & no stack trace', () => {
  const invoke = (err: unknown) => {
    let statusCode = 200;
    let payload: unknown = null;
    const req = { requestId: 'req-test-123' } as unknown as Parameters<typeof jsonErrorHandler>[1];
    const res = {
      status(code: number) {
        statusCode = code;
        return this;
      },
      json(body: unknown) {
        payload = body;
        return this;
      },
    } as unknown as Parameters<typeof jsonErrorHandler>[2];
    jsonErrorHandler(err, req, res, () => undefined);
    return { statusCode, payload: payload as Record<string, unknown> };
  };

  assert.equal(invoke({ status: 413 }).statusCode, 413);
  assert.equal(invoke({ status: 415 }).statusCode, 415);
  assert.equal(invoke({ status: 405 }).statusCode, 405);
  assert.equal(invoke(new SyntaxError('Unexpected token')).statusCode, 400);

  const err500 = invoke(new Error('Sensitive internal stack detail'));
  assert.equal(err500.statusCode, 500);
  assert.equal(err500.payload.requestId, 'req-test-123');
  assert.ok(!JSON.stringify(err500.payload).includes('Sensitive internal stack detail'));
});

test('[SEC-7] createRateLimiter resets after injectable clock window and bounds memory at maxKeys', () => {
  let fakeNow = 100_000;
  const limiter = createRateLimiter({
    windowMs: 10_000,
    max: 1,
    maxKeys: 2,
    keyPrefix: 'clock-test',
    clockFn: () => fakeNow,
  });

  const run = (ip: string) => {
    let status = 200;
    let passed = false;
    const req = { ip } as unknown as Parameters<typeof limiter>[0];
    const res = {
      setHeader: () => undefined,
      status(code: number) {
        status = code;
        return this;
      },
      json: () => res,
    } as unknown as Parameters<typeof limiter>[1];
    limiter(req, res, () => {
      passed = true;
    });
    return { status, passed };
  };

  assert.equal(run('10.0.0.1').passed, true);
  assert.equal(run('10.0.0.1').status, 429);

  // Fill map to maxKeys and trigger eviction
  assert.equal(run('10.0.0.2').passed, true);
  assert.equal(run('10.0.0.3').passed, true);

  // Advance clock past windowMs -> 10.0.0.1 must be allowed again
  fakeNow += 11_000;
  assert.equal(run('10.0.0.1').passed, true);
});

test('[QUAL-4] WCAG 2.2 AA: index.html includes <noscript> emergency fallback and Hindi/Punjabi lang attributes exist', () => {
  const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  const appTsx = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf8');

  assert.ok(indexHtml.includes('<noscript>'), 'Missing <noscript> fallback');
  assert.ok(indexHtml.includes('112'), 'Noscript message should include emergency helpline 112');
  assert.ok(appTsx.includes('lang="hi"'), 'Missing lang="hi" on Hindi controls');
  assert.ok(appTsx.includes('lang="pa"'), 'Missing lang="pa" on Punjabi controls');
  assert.ok(appTsx.includes('aria-pressed={letterLang === code}'), 'Missing aria-pressed on letter language toggle');
});
