/**
 * Admin Command Access RBAC routes for CivicPulse AI.
 *
 * Extracted from `createApiApp.ts` so public citizen routes and privileged
 * municipal administrator routes stay modular, readable, and easy to audit.
 */
import type { Express, RequestHandler } from 'express';
import type { AdminAuthManager } from './adminAuth.ts';
import type { PersistentTicketRepository } from './neonStore.ts';
import { rejectDangerousBodyKeys, safeServerLog } from './security.ts';

export interface AdminRoutesDeps {
  ticketRepo: PersistentTicketRepository;
  adminAuth: AdminAuthManager;
  authLimiter: RequestHandler;
  smallJsonParser: RequestHandler;
  ticketJsonParser: RequestHandler;
}

/** Registers `/api/admin/*` authentication and RBAC endpoints on the Express app. */
export function registerAdminRoutes(app: Express, deps: AdminRoutesDeps): void {
  const { ticketRepo, adminAuth, authLimiter, smallJsonParser, ticketJsonParser } = deps;

  app.get('/api/admin/status', (_req, res) => {
    res.json({ ok: true, ...adminAuth.getStatus() });
  });

  app.post('/api/admin/claim', authLimiter, smallJsonParser, rejectDangerousBodyKeys, (req, res) => {
    const email = String(req.body?.email ?? '');
    const password = String(req.body?.password ?? '');
    const outcome = adminAuth.claimFirstRunAdmin(email, password);
    if (!outcome.ok) {
      safeServerLog('warn', 'admin_claim_rejected', { email });
      res.status(400).json(outcome);
      return;
    }
    safeServerLog('info', 'admin_claimed', { email: outcome.email });
    res.status(201).json(outcome);
  });

  app.post('/api/admin/login', authLimiter, smallJsonParser, rejectDangerousBodyKeys, (req, res) => {
    const email = String(req.body?.email ?? '');
    const password = String(req.body?.password ?? '');
    const clientKey = req.ip || 'local';
    const outcome = adminAuth.login(email, password, clientKey);
    if (!outcome.ok) {
      safeServerLog('warn', 'admin_login_failed', { status: outcome.status });
      res.status(outcome.status).json({ ok: false, error: outcome.error });
      return;
    }
    safeServerLog('info', 'admin_login_success', { email: outcome.email });
    res.json(outcome);
  });

  app.post('/api/admin/logout', smallJsonParser, (req, res) => {
    adminAuth.revokeToken(req.headers.authorization);
    res.json({ ok: true });
  });

  app.post('/api/admin/tickets/override', ticketJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const outcome = await ticketRepo.upsert(req.body?.ticket);
      if (!outcome) {
        res.status(400).json({ ok: false, error: 'Invalid ticket payload.' });
        return;
      }
      safeServerLog('info', 'admin_ticket_override_saved', {
        id: outcome.ticket.id,
        st: outcome.ticket.st,
        mode: outcome.mode,
        actor: session.email,
      });
      res.json({ ok: true, mode: outcome.mode, ticket: outcome.ticket, actor: session.email });
    } catch (err) {
      safeServerLog('error', 'admin_ticket_override_db_error', {
        actor: session.email,
        reason: err instanceof Error ? err.message : 'unknown',
      });
      res.status(503).json({ ok: false, error: 'Database unavailable. Failed to apply admin override.' });
    }
  });

  app.get('/api/admin/state', async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const [ticketList, officers, departments, auditLogs] = await Promise.all([
        ticketRepo.list(500),
        ticketRepo.listOfficers(),
        ticketRepo.listDepartments(),
        ticketRepo.listAuditLogs(100),
      ]);
      safeServerLog('info', 'admin_state_fetched', {
        actor: session.email,
        mode: ticketList.mode,
        ticketCount: ticketList.tickets.length,
        officerCount: officers.length,
      });
      res.json({
        ok: true,
        mode: ticketList.mode,
        tickets: ticketList.tickets,
        officers,
        departments,
        auditLogs,
      });
    } catch (err) {
      safeServerLog('error', 'admin_state_fetch_error', {
        actor: session.email,
        reason: err instanceof Error ? err.message : 'unknown',
      });
      res.status(500).json({ ok: false, error: 'Failed to load admin console state.' });
    }
  });

  app.post('/api/admin/officers', smallJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const saved = await ticketRepo.addOfficer(
        String(req.body?.email ?? ''),
        String(req.body?.dept ?? '')
      );
      if (!saved) {
        res.status(400).json({ ok: false, error: 'Valid officer email and department required.' });
        return;
      }
      res.status(201).json({ ok: true, officer: saved });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to save officer.' });
    }
  });

  app.delete('/api/admin/officers', smallJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const removed = await ticketRepo.revokeOfficer(String(req.body?.email ?? ''));
      if (!removed) {
        res.status(400).json({ ok: false, error: 'Valid officer email required.' });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to revoke officer.' });
    }
  });

  app.put('/api/admin/departments', smallJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const saved = await ticketRepo.saveDepartment(
        String(req.body?.catKey ?? ''),
        String(req.body?.name ?? ''),
        String(req.body?.helpline ?? ''),
        String(req.body?.email ?? ''),
        String(req.body?.phone ?? '')
      );
      if (!saved) {
        res.status(400).json({
          ok: false,
          error: 'Valid department category, name, and helpline required.',
        });
        return;
      }
      res.json({ ok: true, department: saved });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to save department.' });
    }
  });

  app.post('/api/admin/audit', smallJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const session = adminAuth.verifyBearerToken(req.headers.authorization);
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    try {
      const action = String(req.body?.action ?? '').trim();
      if (!action) {
        res.status(400).json({ ok: false, error: 'Audit action is required.' });
        return;
      }
      const entry = await ticketRepo.addAuditLog(session.email, action);
      res.status(201).json({ ok: true, entry });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to record audit entry.' });
    }
  });
}
