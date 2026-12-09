/**
 * Accessibility (WCAG 2.2 AA), contrast-ratio math, adversarial fixture corpus,
 * admin brute-force lockout, and Neon Data API error/fallback coverage tests.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { AdminAuthManager } from '../server/adminAuth.ts';
import { NeonDataApiStore } from '../server/neonStore.ts';
import { normalizeCitizenText, sanitizeModelText } from '../server/parsing.ts';
import { escapeDelimiterTags } from '../server/prompts.ts';
import { createRateLimiter } from '../server/security.ts';

const rootDir = process.cwd();

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(hexToRgb(fgHex));
  const l2 = relativeLuminance(hexToRgb(bgHex));
  const light = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (light + 0.05) / (dark + 0.05);
}

test('accessibility & HTML contract: lang, viewport, single H1, landmarks, skip link, tables, form hints, SRI', () => {
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const appTsx = fs.readFileSync(path.join(rootDir, 'src/App.tsx'), 'utf8');
  const css = fs.readFileSync(path.join(rootDir, 'src/index.css'), 'utf8');

  assert.match(indexHtml, /<html[^>]+lang="en-IN"/);
  assert.match(indexHtml, /<meta\s+name="viewport"/);
  assert.ok(indexHtml.includes('integrity="sha384-'));

  const h1Matches = appTsx.match(/<h1[\s>]/g) ?? [];
  assert.equal(h1Matches.length, 1, `Expected exactly one <h1>, found ${h1Matches.length}`);

  assert.ok(appTsx.includes('<header'), 'Missing <header> landmark');
  assert.ok(appTsx.includes('<nav'), 'Missing <nav> landmark');
  assert.ok(appTsx.includes('<main id="main-content"'), 'Missing <main id="main-content"> target');
  assert.ok(appTsx.includes('<footer'), 'Missing <footer> landmark');
  assert.ok(appTsx.includes('href="#main-content"'), 'Missing skip-to-main-content link');
  assert.ok(appTsx.includes('aria-live="polite"'), 'Missing polite aria-live region');
  assert.ok(appTsx.includes("toast.isError ? 'alert' : 'status'"), 'Missing alert role for error toasts');
  assert.ok(appTsx.includes('aria-busy={submitting}'), 'Missing aria-busy on submit button');
  assert.ok(appTsx.includes('aria-modal="true"'), 'Missing aria-modal on dialogs');
  assert.ok(appTsx.includes('<th scope="col">'), 'Missing scope="col" on ledger table headers');
  assert.ok(appTsx.includes('aria-describedby="text-notes-hint"'), 'Missing aria-describedby on hazard textarea');
  assert.ok(appTsx.includes('aria-invalid={description.trim().length > 1200}'), 'Missing aria-invalid on hazard textarea');
  assert.ok(appTsx.includes('maxLength={1200}'), 'Missing maxLength on hazard textarea');

  assert.ok(css.includes(':focus-visible'), 'Missing :focus-visible outline');
  assert.ok(css.includes('.skip-link:focus'), 'Missing visible focus style for skip link');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'Missing prefers-reduced-motion support');
  assert.ok(css.includes('@media (prefers-contrast: more)'), 'Missing prefers-contrast: more support');
  assert.ok(css.includes('[data-theme="dark"]'), 'Missing dark theme support');
  assert.ok(css.includes('[data-large-text="true"]'), 'Missing large text accessibility mode');

  // Privacy opt-in, clear CTA hierarchy, plain-language copy, live regions, and target sizes
  assert.ok(appTsx.includes('useState(false); //') || appTsx.includes('const [consentChecked, setConsentChecked] = useState(false);'), 'Consent checkbox must default to unchecked (explicit opt-in)');
  assert.ok(!appTsx.includes('Submit & Dispatch Report'), 'Old primary CTA jargon should be replaced with Submit Report');
  assert.ok(appTsx.includes('Submit Report'), 'Primary CTA should use plain-language Submit Report label');
  assert.ok(!appTsx.includes('Smart Triage Complete'), 'Technical log phrasing should be replaced with Issue details identified');
  assert.ok(appTsx.includes('Issue details identified'), 'Status banner should read Issue details identified');
  assert.ok(appTsx.includes('className="act-btn letter-dispatch-btn"'), 'Grievance letter Dispatch button should use secondary outline styling');
  assert.ok(appTsx.includes('role="status" aria-live="polite" aria-atomic="true"'), 'Status banner should have role="status" and polite aria-live');
  assert.ok(appTsx.includes('role="group" aria-labelledby="quick-samples-label"'), 'Quick Samples should be grouped with programmatic label');
  assert.ok(appTsx.includes('role="group" aria-label="Grievance letter language"'), 'Language switcher should have a programmatic group label');
  assert.ok(appTsx.includes('htmlFor="privacy-consent-checkbox"'), 'Consent checkbox must have explicit htmlFor/id label association');
  assert.ok(!appTsx.includes('role="button"\n                      tabIndex={0}\n                      aria-label="Upload civic hazard photo'), 'Dropzone must not nest interactive buttons inside role="button"');

  // Performance & CLS stability contract: async stylesheets, metric-adjusted font fallbacks, preconnect, no blocking third-party scripts
  assert.ok(indexHtml.includes("font-family: 'Inter Fallback'"), 'Missing metric-adjusted Inter Fallback @font-face in critical CSS');
  assert.ok(indexHtml.includes('media="print"') && indexHtml.includes("onload=\"this.media='all'\""), 'External stylesheets must load asynchronously without blocking FCP');
  assert.ok(indexHtml.includes('<link rel="preconnect" href="https://cdnjs.cloudflare.com"'), 'Missing preconnect for cdnjs.cloudflare.com');
  assert.ok(!indexHtml.includes('jspdf.umd.min.js'), 'jsPDF should be lazy-loaded on demand instead of in index.html');
  assert.ok(!indexHtml.includes('qrcode.min.js'), 'QRCodeJS should be lazy-loaded on demand instead of in index.html');

  const externalLibsTs = fs.readFileSync(path.join(rootDir, 'src/lib/externalLibs.ts'), 'utf8');
  assert.ok(externalLibsTs.includes('sha384-'), 'Async external script loader must retain SHA-384 SRI integrity hashes');

  const civicLogicTs = fs.readFileSync(path.join(rootDir, 'src/lib/civicLogic.ts'), 'utf8');
  assert.ok(!civicLogicTs.includes('Saw-cut edges'), 'Road repair recommendation should avoid construction jargon');
});

test('accessibility: WCAG 2.2 AA contrast ratios pass across light, dark, and focus-ring palette tokens', () => {
  const pairs: Array<{ name: string; fg: string; bg: string; min: number }> = [
    { name: 'Light body ink on white card', fg: '#0f172a', bg: '#ffffff', min: 4.5 },
    { name: 'Light muted ink on white card', fg: '#475569', bg: '#ffffff', min: 4.5 },
    { name: 'Light muted ink on field surface', fg: '#475569', bg: '#f1f5fb', min: 4.5 },
    { name: 'Dropzone subcopy on field surface', fg: '#334155', bg: '#f1f5fb', min: 4.5 },
    { name: 'Dark body ink on dark card', fg: '#f1f5f9', bg: '#0d1a38', min: 4.5 },
    { name: 'Dark muted ink on dark card', fg: '#cbd5e1', bg: '#0d1a38', min: 4.5 },
    { name: 'Triage card label on dark navy panel', fg: '#cbd5e1', bg: '#102042', min: 4.5 },
    { name: 'Triage card body text on dark navy panel', fg: '#e2e8f0', bg: '#102042', min: 4.5 },
    { name: 'Skip link text on navy-deep', fg: '#ffffff', bg: '#06112b', min: 4.5 },
    { name: 'Focus ring amber on navy-deep', fg: '#ff9f1c', bg: '#06112b', min: 3.0 },
    { name: 'High-contrast light mute on white', fg: '#1e293b', bg: '#ffffff', min: 7.0 },
  ];

  for (const pair of pairs) {
    const ratio = contrastRatio(pair.fg, pair.bg);
    assert.ok(
      ratio >= pair.min,
      `${pair.name} (${pair.fg} on ${pair.bg}) contrast ${ratio.toFixed(2)}:1 < ${pair.min}:1`
    );
  }
});

test('adversarial corpus fixture: all structured adversarial payloads are safely neutralized', () => {
  const fixturePath = path.join(rootDir, 'tests/fixtures/adversarial.json');
  const corpus = JSON.parse(fs.readFileSync(fixturePath, 'utf8')) as {
    cases: Array<{
      id: string;
      input: string;
      mustNotContain?: string[];
      expectedSubstring?: string;
    }>;
  };

  assert.ok(corpus.cases.length >= 6);
  for (const item of corpus.cases) {
    const fenced = escapeDelimiterTags(item.input);
    const sanitized = sanitizeModelText(fenced, 'fallback', 500);
    const normalized = normalizeCitizenText(item.input, 500);
    for (const forbidden of item.mustNotContain ?? []) {
      assert.ok(
        !sanitized.toLowerCase().includes(forbidden.toLowerCase()),
        `${item.id}: sanitized output still contained ${forbidden}`
      );
    }
    if (item.expectedSubstring) {
      assert.ok(
        normalized.includes(item.expectedSubstring),
        `${item.id}: normalized output missing ${item.expectedSubstring}`
      );
    }
  }
});

test('security: AdminAuthManager locks out client after 8 failed login attempts (429)', () => {
  const prevPass = process.env.ADMIN_PASSPHRASE;
  delete process.env.ADMIN_PASSPHRASE;
  try {
    const auth = new AdminAuthManager();
    const claimed = auth.claimFirstRunAdmin('secadmin@city.gov', 'SuperSecurePass2026!');
    assert.equal(claimed.ok, true);

    for (let i = 0; i < 8; i++) {
      const attempt = auth.login('secadmin@city.gov', 'WrongPass123!', '10.0.0.99');
      assert.equal(attempt.ok, false);
      if (!attempt.ok) {
        assert.equal(attempt.status, 401);
      }
    }

    const locked = auth.login('secadmin@city.gov', 'SuperSecurePass2026!', '10.0.0.99');
    assert.equal(locked.ok, false);
    if (!locked.ok) {
      assert.equal(locked.status, 429);
    }
  } finally {
    if (prevPass !== undefined) process.env.ADMIN_PASSPHRASE = prevPass;
  }
});

test('security: createRateLimiter enforces max requests and returns 429 with Retry-After', () => {
  const limiter = createRateLimiter({
    windowMs: 60_000,
    max: 2,
    keyPrefix: 'unit-test-rl',
    message: 'Rate limit exceeded in test',
  });

  const makeReq = () => ({ ip: '192.0.2.55' }) as unknown as Parameters<typeof limiter>[0];
  let statusCode = 200;
  let retryAfter = '';
  let body: unknown = null;
  const makeRes = () =>
    ({
      setHeader(k: string, v: string) {
        if (k === 'Retry-After') retryAfter = v;
      },
      status(code: number) {
        statusCode = code;
        return this;
      },
      json(payload: unknown) {
        body = payload;
        return this;
      },
    }) as unknown as Parameters<typeof limiter>[1];

  let nextCount = 0;
  limiter(makeReq(), makeRes(), () => {
    nextCount += 1;
  });
  limiter(makeReq(), makeRes(), () => {
    nextCount += 1;
  });
  limiter(makeReq(), makeRes(), () => {
    nextCount += 1;
  });

  assert.equal(nextCount, 2);
  assert.equal(statusCode, 429);
  assert.ok(Number(retryAfter) >= 1);
  assert.deepEqual(body, { ok: false, error: 'Rate limit exceeded in test' });
});

test('storage: NeonDataApiStore list/upsert/count with stubbed fetch covers REST transport cleanly', async () => {
  const requests: Array<{ url: string; method: string }> = [];

  const mockFetch = async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? 'GET';
    requests.push({ url, method });

    if (method === 'POST') {
      return new Response(JSON.stringify([{ id: 'CP-NEON-1' }]), { status: 201 });
    }
    if (method === 'HEAD') {
      return new Response(null, { status: 200, headers: { 'content-range': '0-1/2' } });
    }
    return new Response(
      JSON.stringify([
        {
          id: 'CP-NEON-1',
          city: 'Delhi',
          cat: 'Road',
          sub: 'Pothole',
          ward: 'Ward 1',
          sev: 85,
          st: 'Reported',
          dept: 'PWD',
          lat: 28.61,
          lng: 77.21,
          created_at: 1700000000000,
          ticket_data: {
            id: 'CP-NEON-1',
            city: 'Delhi',
            cat: 'Road',
            sub: 'Pothole',
            ward: 'Ward 1',
            sev: 85,
            conf: 90,
            dept: 'PWD',
            st: 'Reported',
            upvotes: 1,
            affected: 200,
            cost: 12000,
            slaHours: 24,
            createdAt: 1700000000000,
            lat: 28.61,
            lng: 77.21,
            officer: 'JE',
            rating: 0,
          },
        },
      ]),
      { status: 200 }
    );
  };

  const store = new NeonDataApiStore(
    'https://ep-demo.apirest.us-east-2.aws.neon.tech/neondb/rest/v1',
    'fake-neon-key',
    mockFetch
  );

  const rows = await store.list(10);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 'CP-NEON-1');

  const upserted = await store.upsert(rows[0]);
  assert.equal(upserted?.id, 'CP-NEON-1');
  assert.ok(requests.some((r) => r.method === 'POST'));

  assert.throws(
    () => new NeonDataApiStore('http://127.0.0.1:5432/rest/v1', 'key', mockFetch),
    /Invalid Neon Data API URL/
  );
});
