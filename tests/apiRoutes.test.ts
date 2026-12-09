/**
 * End-to-end HTTP integration and error-path tests for server/createApiApp.ts
 * and server/adminRoutes.ts.
 *
 * Spins up an ephemeral localhost Express server with an isolated in-memory
 * TicketRepository, fresh AdminAuthManager, and FakeGeminiGateway so tests
 * never touch production Neon data or external Gemini APIs.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { createApiApp } from '../server/createApiApp.ts';
import { PersistentTicketRepository } from '../server/neonStore.ts';
import { AdminAuthManager } from '../server/adminAuth.ts';
import { resetGeminiCacheForTests } from '../server/gemini.ts';
import { FakeGeminiGateway, noopSleep, type FakeGatewayStep } from './helpers/fakeGeminiGateway.ts';
import { VALID_GEMINI_TRIAGE_JSON } from './fixtures/scenarios.ts';

async function startIsolatedServer(options?: {
  gatewaySteps?: FakeGatewayStep[];
  ticketRepo?: PersistentTicketRepository;
}) {
  resetGeminiCacheForTests();
  const prevDb = process.env.DATABASE_URL;
  const prevNeon = process.env.NEON_DATA_API_URL;
  const prevAdminPass = process.env.ADMIN_PASSPHRASE;
  delete process.env.DATABASE_URL;
  delete process.env.NEON_DATA_API_URL;
  delete process.env.ADMIN_PASSPHRASE;

  const ticketRepo = options?.ticketRepo ?? new PersistentTicketRepository();
  const adminAuth = new AdminAuthManager();

  if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
  if (prevNeon !== undefined) process.env.NEON_DATA_API_URL = prevNeon;
  if (prevAdminPass !== undefined) process.env.ADMIN_PASSPHRASE = prevAdminPass;

  const gateway = new FakeGeminiGateway(
    options?.gatewaySteps ?? [{ type: 'ok', text: VALID_GEMINI_TRIAGE_JSON }]
  );
  const app = createApiApp({
    ticketRepo,
    adminAuth,
    geminiOptions: { gateway, sleepFn: noopSleep, bypassCache: true },
  });

  const server = await new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = (server.address() as AddressInfo).port;
  const baseUrl = `http://127.0.0.1:${port}`;

  return {
    baseUrl,
    gateway,
    ticketRepo,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}

test('HTTP smoke & security headers: health check, OWASP headers, 404 JSON, and CORS rejection', async () => {
  const srv = await startIsolatedServer();
  try {
    const healthRes = await fetch(`${srv.baseUrl}/api/tickets?health=1`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(
      healthRes.headers.get('content-security-policy'),
      "default-src 'none'; frame-ancestors 'none'"
    );
    assert.ok(healthRes.headers.get('permissions-policy')?.includes('geolocation=(self)'));
    assert.equal(healthRes.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(healthRes.headers.get('x-powered-by'), null);

    const adminStatus = await fetch(`${srv.baseUrl}/api/admin/status`);
    assert.ok(adminStatus.headers.get('cache-control')?.includes('no-store'));

    const healthJson = (await healthRes.json()) as { ok: boolean; mode: string; count: number };
    assert.equal(healthJson.ok, true);
    assert.equal(healthJson.mode, 'memory');
    assert.equal(healthJson.count, 0);

    const notFound = await fetch(`${srv.baseUrl}/api/nonexistent-endpoint`);
    assert.equal(notFound.status, 404);
    const nfBody = (await notFound.json()) as { ok: boolean; error: string };
    assert.equal(nfBody.ok, false);

    const evilCors = await fetch(`${srv.baseUrl}/api/tickets`, {
      method: 'POST',
      headers: {
        Origin: 'https://evil-attacker.example',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ticket: { id: 'CP-EVIL' } }),
    });
    assert.equal(evilCors.status, 403);

    const preflight = await fetch(`${srv.baseUrl}/api/tickets`, {
      method: 'OPTIONS',
      headers: { Origin: srv.baseUrl },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('access-control-allow-origin'), srv.baseUrl);
  } finally {
    await srv.close();
  }
});

test('HTTP ticket lifecycle: POST /api/tickets -> GET /api/tickets newest-first + validation & malformed JSON', async () => {
  const srv = await startIsolatedServer();
  try {
    const badJson = await fetch(`${srv.baseUrl}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"ticket": invalid-json',
    });
    assert.equal(badJson.status, 400);
    const badJsonBody = (await badJson.json()) as { ok: boolean; error: string };
    assert.equal(badJsonBody.ok, false);
    assert.ok(!badJsonBody.error.includes('SyntaxError'));

    const protoRes = await fetch(`${srv.baseUrl}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"ticket":{"id":"CP-1","__proto__":{"polluted":true}}}',
    });
    assert.equal(protoRes.status, 400);

    const invalidTicket = await fetch(`${srv.baseUrl}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticket: { id: '../bad-id', lat: 999, lng: 77 } }),
    });
    assert.equal(invalidTicket.status, 400);

    const t1 = {
      id: 'CP-2026-1208-AAA',
      city: 'New Delhi',
      cat: 'Road',
      sub: 'Deep Asphalt Pothole',
      ward: 'Connaught Place',
      sev: 88,
      conf: 91,
      dept: 'Public Works Department (PWD)',
      st: 'Reported',
      upvotes: 1,
      affected: 320,
      cost: 18000,
      slaHours: 24,
      createdAt: 1700000001000,
      lat: 28.6315,
      lng: 77.2167,
      officer: 'Er. R.K. Sharma (JE)',
      rating: 0,
      notes: 'Large pothole near inner circle exit',
    };
    const t2 = {
      ...t1,
      id: 'CP-2026-1208-BBB',
      cat: 'Electrical',
      sub: 'Sparking Feeder Wire',
      sev: 95,
      createdAt: 1700000005000,
    };

    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/tickets`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket: t1 }),
        })
      ).status,
      201
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/tickets`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket: t2 }),
        })
      ).status,
      201
    );

    const listRes = await fetch(`${srv.baseUrl}/api/tickets?limit=10`);
    assert.equal(listRes.status, 200);
    const listJson = (await listRes.json()) as { ok: boolean; tickets: Array<{ id: string }> };
    assert.equal(listJson.ok, true);
    assert.equal(listJson.tickets.length, 2);
    assert.equal(listJson.tickets[0].id, 'CP-2026-1208-BBB');

    const deptRes = await fetch(`${srv.baseUrl}/api/departments`);
    assert.equal(deptRes.status, 200);
    const deptJson = (await deptRes.json()) as { ok: boolean; departments: unknown[] };
    assert.equal(deptJson.ok, true);
    assert.ok(Array.isArray(deptJson.departments));

    assert.equal((await fetch(`${srv.baseUrl}/api/geocode?lat=95&lng=77`)).status, 400);
    assert.equal((await fetch(`${srv.baseUrl}/api/geocode?lat=abc&lng=77`)).status, 400);
  } finally {
    await srv.close();
  }
});

test('HTTP Gemini routes: status, happy path, safety block (422), rate limit (429), timeout (504)', async () => {
  const srv = await startIsolatedServer({
    gatewaySteps: [
      { type: 'ok', text: VALID_GEMINI_TRIAGE_JSON },
      { type: 'blocked', blockReason: 'SAFETY' },
      { type: 'error', message: 'RESOURCE_EXHAUSTED 429', status: 429 },
      { type: 'error', message: 'RESOURCE_EXHAUSTED 429', status: 429 },
      { type: 'error', message: 'ETIMEDOUT timed out', status: 504 },
      { type: 'error', message: 'ETIMEDOUT timed out', status: 504 },
    ],
  });
  try {
    const statusRes = await fetch(`${srv.baseUrl}/api/gemini/status`);
    assert.equal(statusRes.status, 200);
    const statusJson = (await statusRes.json()) as { ok: boolean; model: string };
    assert.equal(statusJson.ok, true);
    assert.equal(statusJson.model, 'gemini-4-hydrogen');

    const post = (notes: string) =>
      fetch(`${srv.baseUrl}/api/gemini`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes, city: 'Delhi', ward: 'Ward 1', lat: 28.61, lng: 77.21 }),
      });

    const okRes = await post('Sparking feeder line near bus stop');
    assert.equal(okRes.status, 200);
    const okJson = (await okRes.json()) as { ok: boolean; result: { category: string; severity: number } };
    assert.equal(okJson.result.category, 'Electrical');
    assert.equal(okJson.result.severity, 95);

    const blockedRes = await post('Blocked report');
    assert.equal(blockedRes.status, 422);

    const limitedRes = await post('Rate limited report');
    assert.equal(limitedRes.status, 429);

    const timeoutRes = await post('Timed out report');
    assert.equal(timeoutRes.status, 504);
  } finally {
    await srv.close();
  }
});

test('HTTP Admin Command Access lifecycle: claim, login, RBAC 401s, validation 400s, overrides, officers, depts, audit & logout', async () => {
  const srv = await startIsolatedServer();
  try {
    // Every privileged route must reject unauthenticated callers with 401
    assert.equal((await fetch(`${srv.baseUrl}/api/admin/state`)).status, 401);
    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/tickets/override`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status,
      401
    );
    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/officers`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status,
      401
    );
    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/officers`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status,
      401
    );
    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/departments`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status,
      401
    );
    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/audit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status,
      401
    );

    const statusJson = (await (await fetch(`${srv.baseUrl}/api/admin/status`)).json()) as { mode: string };
    assert.equal(statusJson.mode, 'unclaimed');

    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/claim`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'bad', password: 'short' }),
        })
      ).status,
      400
    );

    const claimRes = await fetch(`${srv.baseUrl}/api/admin/claim`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@civicpulse.gov', password: 'StrongAdminPass2026!' }),
    });
    assert.equal(claimRes.status, 201);

    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'admin@civicpulse.gov', password: 'WrongPassword123' }),
        })
      ).status,
      401
    );

    const loginJson = (await (
      await fetch(`${srv.baseUrl}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@civicpulse.gov', password: 'StrongAdminPass2026!' }),
      })
    ).json()) as { ok: boolean; token: string };
    const authHeaders = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${loginJson.token}`,
    };

    // Validation 400 branches on authenticated admin routes
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/tickets/override`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ ticket: { id: '../bad' } }),
        })
      ).status,
      400
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ email: 'invalid', dept: 'Unknown' }),
        })
      ).status,
      400
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'DELETE',
          headers: authHeaders,
          body: JSON.stringify({ email: '   ' }),
        })
      ).status,
      400
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/departments`, {
          method: 'PUT',
          headers: authHeaders,
          body: JSON.stringify({ catKey: 'InvalidCat', name: '', helpline: '' }),
        })
      ).status,
      400
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/audit`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ action: '   ' }),
        })
      ).status,
      400
    );

    // Valid ticket override, officer CRUD, department save, and audit log
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/tickets/override`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({
            ticket: {
              id: 'CP-2026-1208-OVR',
              cat: 'Drainage',
              sub: 'Flooding',
              ward: 'Sector 2',
              city: 'Delhi',
              sev: 85,
              st: 'Resolved',
              lat: 28.61,
              lng: 77.21,
              createdAt: Date.now(),
            },
          }),
        })
      ).status,
      200
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ email: 'je.roads@civicpulse.gov', dept: 'Road' }),
        })
      ).status,
      201
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/departments`, {
          method: 'PUT',
          headers: authHeaders,
          body: JSON.stringify({
            catKey: 'Road',
            name: 'PWD Rapid Patch Wing',
            helpline: '1908',
            email: 'pwd@city.gov',
            phone: '911123456789',
          }),
        })
      ).status,
      200
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/audit`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ action: 'Verified CP-2026-1208-OVR resolution' }),
        })
      ).status,
      201
    );

    const stateJson = (await (
      await fetch(`${srv.baseUrl}/api/admin/state`, { headers: authHeaders })
    ).json()) as {
      ok: boolean;
      tickets: Array<{ id: string }>;
      officers: Array<{ email: string }>;
      departments: Array<{ catKey: string; name: string }>;
      auditLogs: string[];
    };
    assert.equal(stateJson.ok, true);
    assert.ok(stateJson.tickets.some((t) => t.id === 'CP-2026-1208-OVR'));
    assert.ok(stateJson.officers.some((o) => o.email === 'je.roads@civicpulse.gov'));
    assert.ok(stateJson.departments.some((d) => d.catKey === 'Road' && d.name === 'PWD Rapid Patch Wing'));
    assert.ok(stateJson.auditLogs.length >= 1);

    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'DELETE',
          headers: authHeaders,
          body: JSON.stringify({ email: 'je.roads@civicpulse.gov' }),
        })
      ).status,
      200
    );

    assert.equal(
      (await fetch(`${srv.baseUrl}/api/admin/logout`, { method: 'POST', headers: authHeaders })).status,
      200
    );
    assert.equal((await fetch(`${srv.baseUrl}/api/admin/state`, { headers: authHeaders })).status, 401);
  } finally {
    await srv.close();
  }
});

test('HTTP storage outage resilience: returns 503/500 cleanly without fake success when DB throws', async () => {
  const failingRepo = {
    getMode: () => 'neon-sql' as const,
    getHealth: async () => {
      throw new Error('DB down');
    },
    list: async () => {
      throw new Error('DB down');
    },
    upsert: async () => {
      throw new Error('DB down');
    },
    listOfficers: async () => {
      throw new Error('DB down');
    },
    addOfficer: async () => {
      throw new Error('DB down');
    },
    revokeOfficer: async () => {
      throw new Error('DB down');
    },
    listDepartments: async () => {
      throw new Error('DB down');
    },
    saveDepartment: async () => {
      throw new Error('DB down');
    },
    listAuditLogs: async () => {
      throw new Error('DB down');
    },
    addAuditLog: async () => {
      throw new Error('DB down');
    },
  } as unknown as PersistentTicketRepository;

  const srv = await startIsolatedServer({ ticketRepo: failingRepo });
  try {
    assert.equal((await fetch(`${srv.baseUrl}/api/tickets`)).status, 500);
    assert.equal((await fetch(`${srv.baseUrl}/api/departments`)).status, 500);
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/tickets`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket: { id: 'CP-DB-FAIL' } }),
        })
      ).status,
      503
    );

    // Claim & verify admin outage branches return clean 503/500 JSON
    const claimJson = (await (
      await fetch(`${srv.baseUrl}/api/admin/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'ops@civicpulse.gov', password: 'StrongAdminPass2026!' }),
      })
    ).json()) as { token: string };
    const authHeaders = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${claimJson.token}`,
    };

    assert.equal((await fetch(`${srv.baseUrl}/api/admin/state`, { headers: authHeaders })).status, 500);
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/tickets/override`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ ticket: { id: 'CP-1' } }),
        })
      ).status,
      503
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ email: 'a@b.com', dept: 'Road' }),
        })
      ).status,
      500
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/officers`, {
          method: 'DELETE',
          headers: authHeaders,
          body: JSON.stringify({ email: 'a@b.com' }),
        })
      ).status,
      500
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/departments`, {
          method: 'PUT',
          headers: authHeaders,
          body: JSON.stringify({ catKey: 'Road', name: 'PWD', helpline: '1908' }),
        })
      ).status,
      500
    );
    assert.equal(
      (
        await fetch(`${srv.baseUrl}/api/admin/audit`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ action: 'Test' }),
        })
      ).status,
      500
    );
  } finally {
    await srv.close();
  }
});
