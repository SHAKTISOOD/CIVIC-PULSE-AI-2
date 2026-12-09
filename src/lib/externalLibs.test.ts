import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXTERNAL_SCRIPTS,
  ensureLeaflet,
  ensurePdfLibs,
  loadExternalScript,
} from './externalLibs';

test('EXTERNAL_SCRIPTS specs enforce HTTPS and SHA-384 SRI integrity', () => {
  for (const spec of Object.values(EXTERNAL_SCRIPTS)) {
    assert.ok(spec.src.startsWith('https://'), `${spec.id} must use HTTPS`);
    assert.ok(spec.integrity.startsWith('sha384-'), `${spec.id} must specify sha384 SRI`);
  }
});

test('loadExternalScript returns false safely when document is unavailable (SSR/Node)', async () => {
  const prevDoc = globalThis.document;
  // @ts-expect-error test SSR environment
  delete globalThis.document;
  try {
    assert.equal(await loadExternalScript(EXTERNAL_SCRIPTS.leafletJs), false);
    assert.equal(await ensureLeaflet(), false);
    assert.equal(await ensurePdfLibs(), false);
  } finally {
    if (prevDoc !== undefined) globalThis.document = prevDoc;
  }
});

test('loadExternalScript injects async SRI script once, handles success and error gracefully', async () => {
  type Listener = () => void;
  const scripts = new Map<string, Record<string, unknown>>();
  const listeners = new Map<string, Record<string, Listener[]>>();

  const makeEl = () => {
    const el: Record<string, unknown> = {
      id: '',
      src: '',
      async: false,
      defer: false,
      integrity: '',
      crossOrigin: '',
      referrerPolicy: '',
      dataset: {} as Record<string, string>,
      addEventListener(type: string, fn: Listener) {
        const key = String(el.id);
        const bucket = listeners.get(key) ?? {};
        bucket[type] = [...(bucket[type] ?? []), fn];
        listeners.set(key, bucket);
      },
    };
    return el;
  };

  const fakeDocument = {
    getElementById: (id: string) => scripts.get(id) ?? null,
    createElement: () => makeEl(),
    head: {
      appendChild: (el: Record<string, unknown>) => {
        scripts.set(String(el.id), el);
      },
    },
  };

  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  // @ts-expect-error test DOM stub
  globalThis.document = fakeDocument;
  // @ts-expect-error test window stub
  globalThis.window = {};

  try {
    // 1. Success path with deduplicated concurrent calls
    const p1 = loadExternalScript({
      id: 'test-ok-lib',
      src: 'https://unpkg.com/example.js',
      integrity: 'sha384-test',
    });
    const p2 = loadExternalScript({
      id: 'test-ok-lib',
      src: 'https://unpkg.com/example.js',
      integrity: 'sha384-test',
    });
    assert.equal(p1, p2);
    const injected = scripts.get('test-ok-lib')!;
    assert.equal(injected.async, true);
    assert.equal(injected.defer, true);
    assert.equal(injected.crossOrigin, 'anonymous');
    assert.equal(injected.referrerPolicy, 'no-referrer');
    assert.equal(injected.integrity, 'sha384-test');

    listeners.get('test-ok-lib')?.load?.forEach((fn) => fn());
    assert.equal(await p1, true);

    // 2. Re-calling on already-loaded script tag returns true immediately
    assert.equal(
      await loadExternalScript({
        id: 'test-ok-lib',
        src: 'https://unpkg.com/example.js',
        integrity: 'sha384-test',
      }),
      true
    );

    // 3. Error path resolves false without throwing
    const pErr = loadExternalScript({
      id: 'test-fail-lib',
      src: 'https://unpkg.com/broken.js',
      integrity: 'sha384-broken',
    });
    listeners.get('test-fail-lib')?.error?.forEach((fn) => fn());
    assert.equal(await pErr, false);

    // 4. Timeout path resolves false cleanly
    const pTimeout = loadExternalScript(
      {
        id: 'test-timeout-lib',
        src: 'https://unpkg.com/slow.js',
        integrity: 'sha384-slow',
      },
      10
    );
    assert.equal(await pTimeout, false);

    // 5. ensureLeaflet / ensurePdfLibs when loading dynamically vs short-circuiting
    const pLeaflet = ensureLeaflet();
    (globalThis.window as unknown as Record<string, unknown>).L = {};
    listeners.get(EXTERNAL_SCRIPTS.leafletJs.id)?.load?.forEach((fn) => fn());
    assert.equal(await pLeaflet, true);
    assert.equal(await ensureLeaflet(), true);

    (globalThis.window as unknown as Record<string, unknown>).jspdf = {};
    const pPdfPartial = ensurePdfLibs();
    (globalThis.window as unknown as Record<string, unknown>).QRCode = function () {};
    listeners.get(EXTERNAL_SCRIPTS.qrCode.id)?.load?.forEach((fn) => fn());
    assert.equal(await pPdfPartial, true);
    assert.equal(await ensurePdfLibs(), true);
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
  }
});
