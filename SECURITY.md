# Security Policy

## Supported Versions

The latest commit on the `main` branch of **CivicPulse AI** receives security updates and dependency patches.

## STRIDE Threat Model Summary

| Threat Category | Attack Surface | Mitigation Status | Code Evidence |
| --- | --- | --- | --- |
| **Spoofing** | Admin Command Console & API keys | PRESENT | `server/adminAuth.ts` (`scryptSync` + `timingSafeEqual`, HMAC-SHA256 Bearer tokens, 8-attempt lockout); `server/config.ts` (server-side env only, ignores `VITE_` vars) |
| **Tampering** | Citizen reports, JSON payloads, prompt injection, CSV exports | PRESENT | `server/security.ts` (`validateJsonStructure` depth ≤ 6 / keys ≤ 80, prototype-pollution block); `server/prompts.ts` (`<citizen_report>` XML fencing); `server/parsing.ts` (NFC + CRLF + bidi stripping while preserving Hindi/Punjabi ZWJ/ZWNJ); `src/lib/civicLogic.ts` (CSV formula neutralization) |
| **Repudiation** | Admin ticket overrides, officer/department edits | PRESENT | `server/adminRoutes.ts` & `server/security.ts` (`X-Request-Id` correlation header, structured JSON logs, admin audit trail in Neon PostgreSQL) |
| **Information Disclosure** | Error traces, log leaks, cached API responses, EXIF metadata | PRESENT | `server/security.ts` (`redactSensitiveData`, `Cache-Control: no-store` on all `/api/*`, `Cross-Origin-Resource-Policy: same-origin`, generic 500s with `requestId`); `server/config.ts` (`toJSON()` redacts API key) |
| **Denial of Service** | Floods, oversized uploads, deep JSON bombs, Gemini quota exhaustion | PRESENT | `server/security.ts` (tiered memory-bounded rate limiters with `Retry-After`, route-scoped body limits); `server/gemini.ts` (`maxOutputTokens: 1024`, 64-entry LRU TTL cache, bounded exponential backoff + jitter) |
| **Elevation of Privilege** | Unauthenticated admin endpoints, SSRF, XSS via uploaded files or AI output | PRESENT | `server/adminRoutes.ts` (Bearer verification on every privileged route); `server/neonStore.ts` & `server/createApiApp.ts` (hardcoded HTTPS host allowlists); `server/parsing.ts` (HTML/URI stripping + unknown-key dropping); `index.html` (SHA-384 SRI hashes) |

## Privacy Notice & Honest Limitations

- **Third-Party Processing**: When live Gemini triage (`POST /api/gemini`) is enabled, the citizen hazard text/photo and ward context are sent to Google's Gemini API and processed under Google's applicable API terms. Reverse geocoding (`GET /api/geocode`) queries OpenStreetMap Nominatim with coordinates only.
- **Persistence**: Submitted hazard reports and coordinates are stored in Neon PostgreSQL (or in-memory/IndexedDB fallback during offline/local sessions) so citizens and municipal officers can track SLA resolution in the public ledger. Citizens can opt into **Anonymous** reporting and **Blur faces/plates** before upload.
- **Honest Limits**: CivicPulse AI does **not** claim formal GDPR/DPDP legal certification, absolute anonymity, or "100% security". In-memory rate limits reset on serverless cold starts; production high-traffic deployments should pair the app with an edge WAF / Redis rate-limit store.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities. Instead, report privately via GitHub Security Advisories on the repository with:
- A clear description of the vulnerability and potential impact
- Minimal reproduction steps or proof-of-concept request
- Suggested mitigation (if available)

We aim to acknowledge reports within 48 hours and provide a fix or mitigation plan within 7 days.
