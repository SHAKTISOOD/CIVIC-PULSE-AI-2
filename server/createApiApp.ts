/**
 * Express API application factory for CivicPulse AI.
 *
 * Mounts OWASP security headers, allowlisted CORS, tiered rate limiters,
 * Gemini triage routes, Neon PostgreSQL / fallback ticket storage routes,
 * reverse geocoding proxy, and Admin Command Access RBAC endpoints.
 */
import 'dotenv/config';
import express, { type Express } from 'express';
import { AdminAuthManager } from './adminAuth.ts';
import { registerAdminRoutes } from './adminRoutes.ts';
import { LIMITS, PRIMARY_GEMINI_MODEL } from './config.ts';
import {
  isGeminiConfigured,
  runCivicTriageWithGemini,
  type TriageExecutionOptions,
  type TriageRequestInput,
} from './gemini.ts';
import { PersistentTicketRepository } from './neonStore.ts';
import {
  attachRequestId,
  createCorsAndOriginGuard,
  createRateLimiter,
  createSecurityHeadersMiddleware,
  jsonErrorHandler,
  rejectDangerousBodyKeys,
  safeServerLog,
} from './security.ts';

export interface CreateApiAppOptions {
  ticketRepo?: PersistentTicketRepository;
  adminAuth?: AdminAuthManager;
  geminiOptions?: TriageExecutionOptions;
}

export function createApiApp(options: CreateApiAppOptions = {}): Express {
  const app = express();
  const ticketRepo = options.ticketRepo ?? new PersistentTicketRepository();
  const adminAuth = options.adminAuth ?? new AdminAuthManager();
  const geminiOptions = options.geminiOptions;

  // SECURITY: Trust first reverse proxy (Vercel / Cloud Run) for accurate client IP rate limiting
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // SECURITY: Apply OWASP security headers, request IDs, and strict allowlisted CORS / cross-origin guard
  app.use(createSecurityHeadersMiddleware());
  app.use('/api', attachRequestId);
  app.use('/api', createCorsAndOriginGuard());

  // SECURITY: Route-scoped JSON body size limits (prevent 15MB DoS on auth/admin endpoints)
  const smallJsonParser = express.json({ limit: '100kb' });
  const ticketJsonParser = express.json({ limit: '2mb' });
  const geminiJsonParser = express.json({ limit: '12mb' });

  // SECURITY: Tiered API rate limiters
  const apiGeneralLimiter = createRateLimiter({
    windowMs: 5 * 60_000,
    max: 240,
    keyPrefix: 'api-general',
  });
  const authLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    max: 15,
    keyPrefix: 'admin-auth',
    message: 'Too many authentication attempts. Please wait 15 minutes before retrying.',
  });
  const ticketWriteLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    max: 30,
    keyPrefix: 'ticket-write',
    message: 'Report submission rate limit reached. Please try again in a few minutes.',
  });
  const geminiLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    max: 20,
    keyPrefix: 'gemini-triage',
    message: 'AI analysis rate limit reached. Please wait before submitting another request.',
  });
  const geocodeLimiter = createRateLimiter({
    windowMs: 5 * 60_000,
    max: 60,
    keyPrefix: 'geocode',
    message: 'Location lookup rate limit reached. Please wait a moment.',
  });

  app.use('/api', apiGeneralLimiter);

  // Constant lightweight liveness endpoint (never calls external APIs or DB)
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, status: 'healthy' });
  });

  // Health & Gemini triage routes
  app.get('/api/gemini/status', (_req, res) => {
    res.json({
      ok: true,
      configured: isGeminiConfigured(),
      model: PRIMARY_GEMINI_MODEL,
    });
  });

  app.post('/api/gemini', geminiLimiter, geminiJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    try {
      const body = (req.body ?? {}) as TriageRequestInput;
      if (typeof body.notes === 'string' && body.notes.length > LIMITS.MAX_TEXT_LENGTH) {
        res.status(400).json({
          ok: false,
          error: `Hazard description exceeds maximum length of ${LIMITS.MAX_TEXT_LENGTH} characters.`,
        });
        return;
      }
      const { result, model } = await runCivicTriageWithGemini(body, geminiOptions);
      res.json({ ok: true, model, result });
    } catch (error) {
      const statusCode =
        typeof error === 'object' && error !== null && 'statusCode' in error
          ? Number((error as { statusCode?: number }).statusCode) || 500
          : 500;
      const safeStatus = statusCode >= 400 && statusCode <= 599 ? statusCode : 500;
      const message =
        safeStatus !== 500 && error instanceof Error
          ? error.message
          : 'AI triage request failed. Please try again.';
      if (safeStatus >= 500) {
        safeServerLog('error', 'gemini_triage_error', { status: safeStatus });
      }
      res.status(safeStatus).json({ ok: false, error: message });
    }
  });

  // Municipal tickets persistence API (Neon PostgreSQL / Neon Data API + safe fallback)
  app.get('/api/tickets', async (req, res) => {
    try {
      if (typeof req.query.health === 'string' && req.query.health === '1') {
        const health = await ticketRepo.getHealth();
        res.json({
          ok: true,
          storage: health.storage,
          mode: health.mode,
          neonEndpointConfigured: health.neonEndpointConfigured,
          neonCredentialsConfigured: health.neonCredentialsConfigured,
          geminiConfigured: isGeminiConfigured(),
          count: health.count,
        });
        return;
      }
      const rawLimit = typeof req.query.limit === 'string' ? Number(req.query.limit) : 500;
      const limit = Number.isFinite(rawLimit) ? Math.min(500, Math.max(1, rawLimit)) : 500;
      const { tickets: rows, mode } = await ticketRepo.list(limit);
      const tickets = rows.map((t) => ({
        id: t.id,
        cat: t.cat,
        ward: t.ward,
        sev: t.sev,
        st: t.st,
        ts: t.createdAt,
        dept: t.dept,
        lat: t.lat,
        lng: t.lng,
        summary: t.sub,
        city: t.city,
        ticket_data: t,
      }));
      res.json({ ok: true, mode, tickets });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to load tickets.' });
    }
  });

  app.post('/api/tickets', ticketWriteLimiter, ticketJsonParser, rejectDangerousBodyKeys, async (req, res) => {
    const incomingId =
      typeof req.body?.ticket?.id === 'string' ? req.body.ticket.id.slice(0, 48) : 'unknown';
    safeServerLog('info', 'ticket_submit_received', {
      id: incomingId,
      mode: ticketRepo.getMode(),
    });
    try {
      const outcome = await ticketRepo.upsert(req.body?.ticket);
      if (!outcome) {
        safeServerLog('warn', 'ticket_submit_validation_failed', { id: incomingId });
        res.status(400).json({ ok: false, error: 'Invalid ticket payload.' });
        return;
      }
      safeServerLog('info', 'ticket_submit_saved', {
        id: outcome.ticket.id,
        cat: outcome.ticket.cat,
        st: outcome.ticket.st,
        mode: outcome.mode,
        hasNotes: Boolean(outcome.ticket.notes),
        hasPhoto: Boolean(outcome.ticket.photoData),
      });
      res.status(201).json({ ok: true, mode: outcome.mode, ticket: outcome.ticket });
    } catch (err) {
      safeServerLog('error', 'ticket_submit_db_error', {
        id: incomingId,
        mode: ticketRepo.getMode(),
        reason: err instanceof Error ? err.message : 'unknown',
      });
      res.status(503).json({
        ok: false,
        error: 'Database is temporarily unavailable. Ticket could not be saved.',
      });
    }
  });

  // Safe reverse geocoding proxy (hardcoded allowlisted Nominatim host + strict lat/lng bounds)
  app.get('/api/geocode', geocodeLimiter, async (req, res) => {
    const lat = typeof req.query.lat === 'string' ? Number(req.query.lat) : Number.NaN;
    const lng = typeof req.query.lng === 'string' ? Number(req.query.lng) : Number.NaN;
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      res.status(400).json({ ok: false, error: 'Valid latitude and longitude are required.' });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), LIMITS.GEOCODE_TIMEOUT_MS);
    try {
      const url = new URL('https://nominatim.openstreetmap.org/reverse');
      url.searchParams.set('format', 'jsonv2');
      url.searchParams.set('lat', lat.toFixed(6));
      url.searchParams.set('lon', lng.toFixed(6));

      const upstream = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'CivicPulseAI/2.6 (municipal-triage-app)',
          Accept: 'application/json',
        },
        signal: controller.signal,
      });
      if (!upstream.ok) {
        res.status(502).json({ ok: false, error: 'Geocoder unavailable.' });
        return;
      }
      const data = await upstream.json();
      res.json(data);
    } catch {
      res.status(502).json({ ok: false, error: 'Geocoder request timed out.' });
    } finally {
      clearTimeout(timer);
    }
  });

  app.get('/api/departments', async (_req, res) => {
    try {
      const departments = await ticketRepo.listDepartments();
      res.json({ ok: true, departments });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to load departments.' });
    }
  });

  // Admin Command Access routes
  registerAdminRoutes(app, {
    ticketRepo,
    adminAuth,
    authLimiter,
    smallJsonParser,
    ticketJsonParser,
  });

  // Always return JSON for unmatched /api/* routes (never plain-text or HTML 404)
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  // SECURITY: Catch JSON parse errors, payload-too-large errors, and unexpected exceptions without stack traces
  app.use(jsonErrorHandler);

  return app;
}
