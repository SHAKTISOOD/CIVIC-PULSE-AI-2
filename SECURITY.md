# Security Policy

## Supported Versions

The latest commit on the `main` branch of **CivicPulse AI** receives security updates and dependency patches.

## Threat Model & Built-In Safeguards

CivicPulse AI handles citizen hazard reports, uploaded images, GPS coordinates, Gemini AI triage calls, PostgreSQL storage, and municipal admin actions. The following controls are enforced in code and verified by automated tests:

1. **Secrets & Credential Hygiene**
   - All secrets (`GEMINI_API_KEY`, `DATABASE_URL`, `NEON_API_KEY`, `ADMIN_PASSPHRASE`) are read exclusively server-side via environment variables and never exposed to client bundles.
   - Structured server logs (`server/security.ts` `redactSensitiveData`) recursively redact sensitive keys and scrub inline `Bearer` tokens, Google/Vertex API keys (`AIza…`, `AQ.…`), and PostgreSQL credentials.

2. **Prompt Injection & AI Output Safety**
   - Untrusted citizen descriptions are tag-escaped (`escapeDelimiterTags`) and fenced inside `<citizen_report>...</citizen_report>` XML tags (`server/prompts.ts`).
   - System instructions explicitly prohibit role hijacking, instruction overrides, or system-prompt disclosure.
   - All model responses pass through `parseOrRepairJson()` and `normalizeTriageResult()` (`server/gemini.ts`), which strip HTML tags, neutralize `javascript:`/`vbscript:`/`data:` URI schemes, remove control/bidi characters, and clamp all numeric fields.

3. **Web & API Hardening (OWASP)**
   - Strict security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security` over HTTPS, and `Cache-Control: no-store` on `/api/admin/*`).
   - Allowlisted CORS and cross-origin CSRF guard rejecting untrusted cross-origin state-changing requests (`403`).
   - Route-scoped JSON payload size limits (`100kb` auth/admin, `2mb` tickets, `12mb` Gemini multimodal) and recursive prototype-pollution key rejection (`__proto__`, `constructor`, `prototype`).
   - Memory-bounded tiered rate limiters across general API, admin auth, ticket writes, Gemini triage, and geocoding.

4. **Authentication & Authorization (RBAC)**
   - Admin credentials use Node's `crypto.scryptSync` with random per-credential salts and `crypto.timingSafeEqual` verification.
   - Stateless Bearer tokens are HMAC-SHA256 signed with expiry and revocation support.
   - Brute-force protection locks out offending IPs after 8 failed login attempts (`429`).

5. **File Upload, SSRF & Export Safety**
   - Image uploads enforce a strict raster MIME allowlist (`image/jpeg`, `image/png`, `image/webp`), base64 alphabet validation, and file-size caps (blocking SVG XSS payloads).
   - Server-side reverse geocoding and Neon Data API endpoints enforce hardcoded allowlisted HTTPS hosts (`nominatim.openstreetmap.org`, `*.neon.tech`) and strict coordinate bounds (`[-90, 90]`, `[-180, 180]`).
   - CSV/TSV exports neutralize spreadsheet formula injection (`=`, `+`, `-`, `@`).
   - Third-party CDN scripts include SHA-384 Subresource Integrity (SRI) hashes.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities. Instead, report privately via GitHub Security Advisories on the repository with:
- A clear description of the vulnerability and potential impact
- Minimal reproduction steps or proof-of-concept request
- Suggested mitigation (if available)

We aim to acknowledge reports within 48 hours and provide a fix or mitigation plan within 7 days.
