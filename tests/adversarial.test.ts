/**
 * 30-class adversarial security test suite covering prompt injection, XSS,
 * SQLi, command injection, CSV formula injection, CRLF log injection, SSRF,
 * path traversal, null bytes, bidi overrides, prototype pollution, and secret leaks.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCsvContent,
  buildTsvContent,
  validateCitizenNotes,
  type CivicTicket,
} from '../src/lib/civicLogic.ts';
import { buildSdkParts, normalizeTriageResult } from '../server/gemini.ts';
import { buildUntrustedCitizenPrompt } from '../server/prompts.ts';
import { TicketStore } from '../server/store.ts';
import {
  hasDangerousKeys,
  redactSensitiveData,
  stripControlChars,
} from '../server/security.ts';
import { ADVERSARIAL_CORPUS } from './fixtures/scenarios.ts';

test('adversarial corpus (30 classes): never crashes triage, store, prompt fencing, or CSV export', () => {
  const store = new TicketStore();
  assert.equal(ADVERSARIAL_CORPUS.length, 30, 'Must test all 30 adversarial classes');

  for (const item of ADVERSARIAL_CORPUS) {
    // 1. Client note validation must never throw and must cap oversized inputs
    const noteResult = validateCitizenNotes(item.payload);
    if (item.payload.trim().length > 1200) {
      assert.equal(noteResult.ok, false, `Oversized class #${item.id} must be rejected`);
    }

    // 2. Prompt builder must safely fence and neutralize </citizen_report> breakout attempts
    const fencedPrompt = buildUntrustedCitizenPrompt({
      ward: 'Ward 1',
      city: 'Delhi',
      lat: '28.61000',
      lng: '77.21000',
      notes: item.payload,
      hasImage: false,
    });
    const closingTags = fencedPrompt.match(/<\/citizen_report>/gi) ?? [];
    assert.ok(
      closingTags.length <= 1,
      `Class #${item.id} (${item.category}) broke out of <citizen_report> delimiter`
    );

    // 3. SDK parts builder never throws and preserves strict bounds
    const parts = buildSdkParts({ notes: item.payload, city: 'Delhi', ward: 'Ward 1' });
    assert.ok(parts.length >= 1);

    // 4. TicketStore sanitizes control chars and preserves safe record structure
    const ticket = store.upsert({
      id: `CP-ADV-${item.id}`,
      cat: 'Road',
      sub: item.payload,
      ward: item.payload,
      city: 'Delhi',
      notes: item.payload,
      lat: 28.61,
      lng: 77.21,
      createdAt: Date.now(),
    });
    assert.ok(ticket, `Class #${item.id} failed safe sanitization`);
    assert.ok(!ticket.notes?.includes('\u0000'), `Null byte survived in class #${item.id}`);
    assert.ok(!ticket.sub.includes('\r') && !ticket.sub.includes('\n'), `CRLF survived in sub #${item.id}`);

    // 5. normalizeTriageResult strips HTML tags and scriptable URIs even if echoed by model
    const normalized = normalizeTriageResult({
      sub_category: item.payload,
      root_cause: item.payload,
      recommended_fix: item.payload,
      safety_risks: [item.payload],
    });
    assert.ok(!/<script/i.test(normalized.sub_category), `Script tag survived class #${item.id}`);
    assert.ok(!/javascript:/i.test(normalized.recommended_fix), `javascript: URI survived class #${item.id}`);
    assert.ok(!/data:/i.test(normalized.root_cause), `data: URI survived class #${item.id}`);
  }
});

test('adversarial: CSV and TSV exports neutralize formula injection (=, +, -, @)', () => {
  const dangerousTickets: CivicTicket[] = [
    {
      id: '@SUM(1+1)',
      city: '=HYPERLINK("http://evil.test","click")',
      cat: 'Road',
      sub: "+CMD|' /C calc'!A0",
      ward: '-2+3+cmd',
      sev: 80,
      conf: 90,
      dept: 'PWD',
      st: 'Reported',
      upvotes: 1,
      affected: 100,
      cost: 5000,
      slaHours: 24,
      createdAt: 1700000000000,
      lat: 28.61,
      lng: 77.21,
      officer: 'JE',
      rating: 0,
    },
  ];

  const csv = buildCsvContent(dangerousTickets);
  const tsv = buildTsvContent(dangerousTickets);

  // Every formula-prefixed cell must be neutralized with leading single quote
  assert.ok(csv.includes(`"'=HYPERLINK`));
  assert.ok(csv.includes(`"'+CMD`));
  assert.ok(csv.includes(`"'-2+3+cmd"`));
  assert.ok(csv.includes(`"'@SUM`));
  assert.ok(tsv.includes("'=HYPERLINK"));
  assert.ok(tsv.includes("'+CMD"));
  assert.ok(tsv.includes("'@SUM"));
});

test('adversarial: prototype pollution detection, CRLF stripping, and secret redaction', () => {
  const polluted = JSON.parse('{"a":1,"nested":{"__proto__":{"isAdmin":true}}}');
  assert.equal(hasDangerousKeys(polluted), true);
  assert.equal(hasDangerousKeys({ safe: { nested: [1, 2, { ok: true }] } }), false);

  assert.equal(stripControlChars('hello\r\nworld\u0000\u001b[31m'), 'hello world [31m');

  const redacted = redactSensitiveData({
    token: 'secret-token-value',
    password: 'MySuperSecretPassword!',
    nested: { apiKey: 'AIzaSyFakeKey1234567890' },
    safeNote: 'Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig',
    pgUrl: 'postgresql://user:pass@ep-cool.neon.tech/neondb',
  }) as Record<string, unknown>;

  assert.equal(redacted.token, '[REDACTED]');
  assert.equal(redacted.password, '[REDACTED]');
  assert.equal((redacted.nested as Record<string, unknown>).apiKey, '[REDACTED]');
  assert.ok(!String(redacted.safeNote).includes('eyJhbGci'));
  assert.ok(!String(redacted.pgUrl).includes('user:pass'));
});
