# CivicPulse AI

> **From Civic Chaos to Structured Municipal Action — Turning Unstructured Citizen Hazard Reports into Verified, SLA-Tracked Dispatch Dossiers.**

`[Build: Vite + TypeScript]` `[Tests: 76 / 76 Passing]` `[Coverage: 90.15% Lines | 85.03% Branches | 91.94% Funcs]` `[WCAG 2.2 AA]` `[Security: OWASP Hardened]` `[License: MIT]`

---

## 1. Chosen Vertical & Target Persona

- **Vertical**: **Civic Governance & Urban Public-Safety Infrastructure** (Roads & PWD, Electrical Utilities, Stormwater Drainage, Municipal Sanitation).
- **Target Personas**:
  1. **Everyday Citizens & Commuters** reporting sudden street hazards (deep potholes, live exposed wires, monsoon waterlogging, overflowing waste) via photo, voice, or text in **English, Hindi, or Punjabi**.
  2. **Municipal Field Officers (Junior Engineers / SDOs)** and **Command Administrators** who need geo-verified, deduplicated, severity-scored work orders with clear SLA escalation tiers instead of fragmented phone calls and unstructured WhatsApp messages.

---

## 2. The Problem (Chaos)

Municipal helplines and citizen portals are flooded with chaotic, unstructured complaints: blurry photos without exact coordinates, colloquial/multilingual voice notes, duplicate reports of the same flooded junction, and urgent life-safety threats (like sparking overhead cables) buried behind routine requests. Citizens rarely receive structured tracking IDs or transparent SLA timelines, and field teams waste hours triaging which department owns the fix.

---

## 3. The Solution (Action)

**CivicPulse AI** bridges raw citizen chaos to immediate, structured municipal action:

1. **Zero-Friction Capture**: Upload/capture a hazard photo (auto-compressed ≤ 1280px with optional face/plate privacy blur and EXIF GPS extraction), dictate by voice (`en-IN` / `hi-IN` / `pa-IN`), or describe in plain text (with live 1,200-char accessible guidance).
2. **Automatic GeoMap Pinpointing**: Acquires live device GPS, reverse-geocodes the exact street/ward/municipality via a server-side Nominatim proxy, flags EXIF-vs-device location mismatches, and detects nearby open duplicates within 50m.
3. **Structured Triage & Explainability**: Produces a 1–100 severity score, tier (`CRITICAL` / `HIGH` / `MODERATE`), responsible municipal department, SLA window, root cause, safety risks, recommended engineering fix, required crew/equipment, estimated repair cost (INR), and affected commuter count — via deterministic instant Smart Triage on the client plus a hardened, modular server-side Gemini triage gateway (`/api/gemini`).
4. **Actionable Dispatch & Accountability**: Persists every ticket to **Neon PostgreSQL** (`/api/tickets`) with automatic **IndexedDB offline queuing** when disconnected, generates trilingual formal grievance letters (`EN` / `HI` / `PA`) with **PDF + QR escalation dossiers** and WhatsApp/CSV/XLS exports, and tracks L1→L4 SLA breaches in a live public ledger and RBAC-protected Admin Command Console.

---

## 4. Two-Minute Demo Walkthrough

1. **Open the Command Center** (`http://localhost:3000`): Observe the live KPI strip, GeoMap auto-lock, and instant triage workspace.
2. **Trigger a Life-Safety Electrical Hazard**: Click the **Exposed Wires** quick sample (or switch to **Text** and type `"Live sparking transformer wire near St. Xavier School in heavy rain"`).
   - Notice the **Red Emergency Life-Safety Banner** immediately surfaces with one-tap `112 / 101 / 100 / 1912` helpline buttons.
   - Inspect the live **Severity Gauge**, **Department Routing**, **Why this score?** explainability breakdown, and trilingual **Grievance Letter** (`EN` / `हिन्दी` / `ਪੰਜਾਬੀ`).
3. **Dispatch & Verify Persistence**: Click **Submit & Dispatch Report →**. A globally collision-safe Incident ID (`CP-YYYY-MMDD-XXXX`) is generated, saved to PostgreSQL, added to the **Live Civic Ledger**, and ready to export as a **PDF + QR Dossier** or search in **Track & Impact**.
4. **Inspect Admin Command Access**: Press `Ctrl+Shift+A` (or click the footer engine chip 5×) to open the RBAC-protected Admin Console (`scrypt` password hashing, timing-safe comparison, stateless HMAC Bearer tokens, officer/department management, SLA override, and immutable audit trail).

---

## 5. Key Features

- **Multimodal Citizen Intake**: Photo drag-and-drop / live camera with client-side canvas compression & privacy blur, trilingual Web Speech voice dictation, and free-text notes.
- **Modular Gemini Triage Pipeline (`server/config.ts`, `server/errors.ts`, `server/prompts.ts`, `server/parsing.ts`, `server/fallback.ts`, `server/gemini.ts`)**: Strict JSON schema output, Unicode NFC + zero-width/bidi stripping, `<citizen_report>` XML untrusted-data fencing, automatic model fallback (`gemini-4-hydrogen` → `gemini-2.5-flash`), bounded exponential backoff with jitter, safety-block detection (422, never retried), singleton SDK client reuse, 64-entry LRU TTL response cache, Markdown JSON repair, output HTML/URI sanitization, and deterministic rule-based fallback.
- **Dual-Mode Persistence & Offline Resilience**: Neon PostgreSQL (`pg` pool + Neon Data API REST support) with graceful in-memory fallback and client-side IndexedDB offline queue auto-flushing on reconnect.
- **Public Transparency & Analytics**: Real-time escalation ledger, L1–L4 SLA breach engine, 50m spatial duplicate detection & citizen upvoting, hotspot ward clustering, animated trend/donut/geo-zone health visualizations, and formula-safe CSV/XLS/PDF+QR exports.
- **Dedicated Admin Command Console (`server/adminRoutes.ts`, `server/adminAuth.ts`)**: First-run claim or env-configured admin credentials, 8-attempt brute-force lockout, officer roster CRUD, department directory editor, ticket SLA escalation/force-resolve, and audit log viewer.

---

## 6. Architecture

```mermaid
flowchart LR
  Citizen["Citizen / Officer Browser<br/>React 19 + Leaflet + IndexedDB"]
  ClientLogic["Deterministic Smart Triage<br/>src/lib/civicLogic.ts"]
  Api["Express Public & Security Layer<br/>server/createApiApp.ts + server/security.ts"]
  AdminRoutes["Admin RBAC Routes<br/>server/adminRoutes.ts + server/adminAuth.ts"]
  GeminiGw["Gemini Pipeline<br/>config.ts • errors.ts • prompts.ts<br/>parsing.ts • fallback.ts • gemini.ts"]
  GeminiApi["Google Gemini API<br/>gemini-4-hydrogen / 2.5-flash"]
  Repo["Persistent Ticket Repository<br/>server/neonStore.ts + server/store.ts"]
  Neon["Neon PostgreSQL"]
  Geo["OpenStreetMap Nominatim<br/>Reverse Geocode Proxy"]

  Citizen --> ClientLogic
  Citizen -->|"POST /api/tickets<br/>GET /api/tickets"| Api
  Citizen -->|"POST /api/gemini"| Api
  Citizen -->|"GET /api/geocode"| Api
  Citizen -->|"POST /api/admin/*"| AdminRoutes

  Api --> GeminiGw --> GeminiApi
  Api --> Repo --> Neon
  AdminRoutes --> Repo
  Api --> Geo
```

---

## 7. Approach & Logic

- **Severity & Escalation Model**: Combines hazard vertical (`Electrical` > `Road` / `Drainage` > `Sanitation`), urgency tier, photo verification, and life-safety keyword signals (live wires, fire, gas leak, structural collapse, school/hospital exposure) into a bounded `1–100` score mapped to `CRITICAL` (≥ 85), `HIGH` (70–84), and `MODERATE` (< 70). Open tickets auto-escalate across **L1 Junior Engineer → L2 SDO → L3 Executive Engineer → L4 Municipal Commissioner** as SLA windows elapse.
- **Prompt Design & Injection Defense**: Prompts live cleanly in `server/prompts.ts` (`PROMPT_VERSION = 2.6.0`). Untrusted citizen text is Unicode NFC-normalized, stripped of zero-width/bidi characters (`normalizeCitizenText`), escaped (`escapeDelimiterTags`), and fenced inside `<citizen_report>...</citizen_report>` tags. All model outputs pass through `parseOrRepairJson()` and `normalizeTriageResult()` with HTML/scriptable-URI stripping, unknown-key dropping, and numeric clamping.
- **Offline-First Reliability**: If the browser is offline or the backend is temporarily unreachable, reports are stored in IndexedDB (`cp_offline_queue`) and automatically flushed on the next `online` event or health check, with honest UI feedback (never showing a fake cloud-sync success).

---

## 8. How It Works (Input → Structured Output Example)

**Raw Citizen Input**:
> *"Live sparking transformer cable hanging low over flooded footpath near St. Xavier School gate, people could get electrocuted!"* (`Ward: Connaught Place`, `GPS: 28.63150, 77.21670`)

**Structured Triage & Dispatch Output**:
```json
{
  "is_valid_civic_issue": true,
  "category": "Electrical",
  "sub_category": "Live Sparking Distribution Cable",
  "severity": 95,
  "tier": "CRITICAL",
  "confidence": 94,
  "department": "Municipal Electricity Board",
  "SLA": "2 – 4 Hours (Emergency)",
  "safety_risks": [
    "Immediate electrocution risk — stay at least 10m away and dial 112 / 1912.",
    "Fire ignition hazard near roadside shops."
  ],
  "recommended_fix": "Isolate feeder transformer and replace damaged overhead span.",
  "resources": ["Emergency Lineman Team", "Insulated Boom Truck", "Immediate Dispatch"],
  "estimated_cost_inr": 28000,
  "affected_people_estimate": 750
}
```

---

## 9. Context Awareness (3 Worked Context-Change Examples)

CivicPulse AI adapts its triage severity, SLA window, department routing, emergency safety notices, and letter language based on real-world context:

| Context Shift | Example Citizen Input | Resulting Output Change |
| --- | --- | --- |
| **1. Routine vs. Life-Safety Vulnerability** | *"Small pothole on side lane"* vs. *"Live sparking overhead wire outside school gate in rain"* | Escalates from `Road` / `MODERATE` (24–48h PWD SLA) to `Electrical` / `CRITICAL` (93–95 severity, 2–4h Emergency Electricity SLA) and activates the red **112 / 101 / 100 / 1912** life-safety banner. |
| **2. Spatial Duplicate & Hotspot Context** | Second citizen reports flooding at `(28.63152, 77.21672)` within **50m** of an existing open Drainage ticket | Haversine proximity guard (`findNearbyDuplicate`) detects the existing ticket, offers a one-tap **Upvote Existing Ticket** action instead of creating clutter, and flags the ward as a **Recurring Geo-Hotspot** once ≥ 3 active tickets cluster. |
| **3. Language & Accessibility Context** | Citizen switches interface/voice to **Hindi (`hi-IN`)** or **Punjabi (`pa-IN`)** and enables **Dark Mode + `A+` Large Text** | Voice dictation, TTS summary read-back, and the official municipal grievance letter immediately regenerate in Hindi/Punjabi with culturally accurate municipal salutations, while UI typography scales to 112% and dark-theme tokens keep ≥ 4.5:1 WCAG AA contrast. |

---

## 10. Assumptions, Limitations & Emergency Notice

- **Assumptions**: Citizens have a modern web browser (desktop or mobile); reverse geocoding relies on OpenStreetMap Nominatim availability; cloud persistence uses Neon PostgreSQL when `DATABASE_URL` or `NEON_DATA_API_URL` is configured (falling back cleanly to memory/IndexedDB for local demos).
- **Limitations**: AI severity, repair cost (INR), and affected-commuter estimates are triage aids for prioritization and require on-site municipal engineering verification before civil contracting. Voice recognition depends on browser `SpeechRecognition` support (graceful sample fallback provided).
- **Emergency Notice**: **CivicPulse AI is not a substitute for emergency dispatch.** For active fires, electrocution, gas leaks, structural collapse, or medical emergencies, immediately move to safety and dial **112** (National Emergency), **101** (Fire), **100** (Police), or **1912** (Electricity Helpline).

---

## 11. Security

See [`SECURITY.md`](./SECURITY.md) for our STRIDE threat model, privacy notice, honest limitations, and vulnerability disclosure policy. Key controls:
- **Zero Hardcoded Secrets**: All API keys, DB URLs, and admin passphrases are loaded exclusively server-side (`server/config.ts`, ignoring `VITE_`-prefixed vars and rejecting keys with whitespace; `loadRuntimeConfig().toJSON()` redacts keys); recursive log redaction strips `Bearer` tokens, API keys (`AIza…`/`AQ.…`), and PostgreSQL credentials.
- **OWASP Hardening**: Strict CSP (`default-src 'none'; frame-ancestors 'none'` on `/api/*`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy: same-origin`, `Cache-Control: no-store` and `X-Request-Id` on all `/api/*` routes, allowlisted CORS/Origin CSRF guard, route-scoped JSON body limits, JSON nesting depth (≤ 6) & key-count (≤ 80) DoS guards, and prototype-pollution (`__proto__`/`constructor`/`prototype`) rejection.
- **Auth & Abuse Protection**: `scrypt` password hashing with random salts, `crypto.timingSafeEqual` verification, HMAC-SHA256 stateless Bearer tokens, 8-attempt brute-force lockout (`429`), and memory-bounded tiered API rate limiters with `Retry-After`.
- **Input & Output Safety**: Unicode NFC + CRLF normalization, control/bidi stripping that **preserves Hindi/Punjabi ZWJ & ZWNJ**, strict boolean-vs-number validation, over-long prompt rejection (`400` without slicing closing delimiters), `maxOutputTokens: 1024`, raster-only MIME + base64 validation (blocks SVG XSS), CSV/TSV formula neutralization (`=`, `+`, `-`, `@`), prompt XML fencing (`<citizen_report>`), HTML/URI stripping + unknown-key dropping on AI outputs, and SHA-384 Subresource Integrity (SRI) on CDN scripts.

---

## 12. Accessibility (WCAG 2.2 AA)

- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`) with a single `<h1>`, logical heading hierarchy, `<th scope="col">` data table headers, `<noscript>` emergency-helpline fallback, and `lang="hi"` / `lang="pa"` language-of-parts attributes.
- Keyboard-accessible **Skip to main content** link (`.skip-link`), high-visibility `3px` `:focus-visible` indicator rings (≥ 3:1 contrast), keyboard-operable dropzone and modals (`Escape` to close).
- Accessible form controls with `maxLength={1200}`, `aria-describedby` helper/character-count hints, `aria-invalid`, `aria-pressed` on language toggles, `aria-live="polite"` triage updates, `role="alert"` + `aria-live="assertive"` error toasts, and `aria-busy` dispatch states.
- Automated **WCAG relative-luminance contrast tests** verifying ≥ 4.5:1 normal-text contrast across light/dark themes, plus built-in **Dark Mode**, **`A+` Large Text (112% scale)**, trilingual **Text-to-Speech**, `@media (prefers-reduced-motion: reduce)`, and `@media (prefers-contrast: more)`.

---

## 13. Efficiency

- **Zero Extra Runtime Dependencies**: Test suite and V8 coverage gate run natively on Node 22 (`node:test` + `tsx --test --experimental-test-coverage --test-coverage-lines=90 --test-coverage-branches=85`).
- **Gemini Quota & Latency Protection**: Singleton `GoogleGenAI` client reuse per key, `ThinkingLevel.LOW` on primary model, bounded 64-entry SHA-256 LRU TTL cache (5 min) eliminating duplicate upstream calls, and client-side instant deterministic triage (`500` runs in **< 26 ms**).
- **Lean Payload & Storage**: Client-side JPEG compression (≤ 1280px), deferred third-party scripts, GPU-composited CSS animations, and repository footprint **< 1 MB** (excluding `node_modules`/`dist`).

---

## 14. Testing & Coverage

See [`TESTING.md`](./TESTING.md) for commands, thresholds, and a copy-paste test template. All tests run offline with zero real Gemini API calls via `FakeGeminiGateway`:

```bash
npm test              # Run full unit, integration, boundary, adversarial & contract suite
npm run test:coverage # Run suite with Node 22 native V8 coverage + 85% line coverage gate
npm run lint          # TypeScript strict typecheck (tsc --noEmit)
npm run build         # Production Vite bundle verification
```

**Latest Verified Run** (`npm run test:coverage` — **76 / 76 passing**, **0 failures**, **~5.5s total**, hard `--test-coverage-lines=90 --test-coverage-branches=85` gate **PASSED**):

| Module | Line % | Branch % | Function % |
| --- | ---: | ---: | ---: |
| `server/parsing.ts` | 98.17% | 98.39% | 100.00% |
| `server/security.ts` | 97.29% | 89.17% | 100.00% |
| `server/adminRoutes.ts` | 95.67% | 76.27% | 100.00% |
| `server/prompts.ts` | 95.27% | 100.00% | 100.00% |
| `server/errors.ts` | 94.69% | 85.19% | 100.00% |
| `server/fallback.ts` | 93.38% | 71.43% | 50.00% |
| `server/config.ts` | 93.22% | 93.33% | 100.00% |
| `src/lib/civicLogic.ts` | 91.31% | 82.14% | 97.67% |
| `server/createApiApp.ts` | 88.19% | 70.27% | 90.91% |
| `server/gemini.ts` | 86.17% | 87.78% | 83.33% |
| `server/adminAuth.ts` | 86.09% | 76.47% | 100.00% |
| `server/store.ts` | 81.76% | 92.06% | 100.00% |
| `server/neonStore.ts` | 65.60% | 67.39% | 61.54% |
| **All Tracked Files** | **90.15%** | **85.03%** | **91.94%** |

---

## 15. Project Structure

```text
.
├── api/index.ts                 # Serverless Express entry point (Vercel)
├── server.ts                    # Local/production Express + Vite server (port 3000)
├── server/
│   ├── config.ts                # Centralized limits, model aliases, env/key resolution
│   ├── errors.ts                # Typed AppError / GatewayError hierarchy with HTTP codes
│   ├── prompts.ts               # Versioned Gemini prompts, XML fencing & JSON schema
│   ├── parsing.ts               # Unicode NFC, zero-width stripping, JSON repair, sanitizer
│   ├── fallback.ts              # Decision-table deterministic rule-based fallback triage
│   ├── gemini.ts                # GeminiGateway, singleton client, LRU TTL cache, jitter backoff
│   ├── createApiApp.ts          # Public API routes, middleware wiring & DI factory
│   ├── adminRoutes.ts           # Privileged Admin Command Access RBAC endpoints
│   ├── security.ts              # OWASP headers, CORS/CSRF guard, rate limiters, redaction
│   ├── adminAuth.ts             # scrypt + HMAC-SHA256 stateless Bearer auth & lockout
│   ├── neonStore.ts             # Neon PostgreSQL (pg + Data API) persistent repository
│   └── store.ts                 # Validated ticket store & sanitization rules
├── src/
│   ├── App.tsx                  # Main CivicPulse AI SPA (Dashboard, Ledger, Tracker, Analytics)
│   ├── index.css                # Theme tokens, WCAG 2.2 AA focus/contrast styles, GPU motion
│   ├── components/              # GeoMapCard, GeoPickerModal, TicketDrawerModal, AdminPortal
│   └── lib/                     # civicLogic.ts, browserUtils.ts, useMotionEffects.ts
├── tests/
│   ├── helpers/fakeGeminiGateway.ts # Injectable fake (ok, error, safety_block, timeout, failN)
│   ├── fixtures/scenarios.ts        # Realistic civic scenarios + 30-class adversarial vectors
│   ├── fixtures/adversarial.json    # Structured JSON adversarial payload corpus
│   ├── geminiGateway.test.ts        # Gateway, clock TTL, jitter, safety block, timeout, NFC tests
│   ├── apiRoutes.test.ts            # Full HTTP route, RBAC 401/400, and DB 503 outage tests
│   ├── boundariesAndDecisions.test.ts # Parametrised boundaries + 500-run micro-benchmark
│   ├── adversarial.test.ts          # 30-class security & prompt-injection test suite
│   └── accessibilityAndContract.test.ts # WCAG 2.2 AA contrast math, contract, lockout & storage
├── .github/workflows/ci.yml     # Automated CI (typecheck, coverage-gated tests, prod build)
├── SECURITY.md                  # Threat model, controls & vulnerability reporting
├── TESTING.md                   # Test architecture, thresholds & test template
├── CONTRIBUTING.md              # Contribution & Conventional Commit guidelines
└── LICENSE                      # MIT License
```

---

## 16. Environment Variables

Configure these in `.env` (local) or your hosting provider's secrets (never commit `.env`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For live AI route | Server-side Google Gemini / Vertex Express API key (`POST /api/gemini`) |
| `DATABASE_URL` | Optional | Neon PostgreSQL connection string (`pg` pool persistence) |
| `NEON_DATA_API_URL` | Optional | Neon PostgREST Data API endpoint (HTTPS `*.neon.tech` allowlisted) |
| `NEON_API_KEY` | Optional | Bearer token for Neon Data API when `NEON_DATA_API_URL` is used |
| `ADMIN_EMAIL` | Optional | Pre-configured Admin Command Access email (otherwise first-run claim UI) |
| `ADMIN_PASSPHRASE` | Optional | Pre-configured Admin passphrase & HMAC token signing secret |
| `ALLOWED_ORIGINS` | Optional | Comma-separated extra trusted CORS origins for cross-origin deployments |
| `PORT` | Optional | Server port (default `3000`) |

---

## 17. Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and configure optional keys
cp .env.example .env

# 3. Run typecheck and coverage-gated test suite
npm run lint
npm run test:coverage

# 4. Start full-stack dev server on http://localhost:3000
npm run dev
```

---

## 18. Challenge Mapping (*"From Chaos to Action: The Gemini Life Bridge"*)

| Challenge Dimension | CivicPulse AI Evidence |
| --- | --- |
| **Chaos → Action Bridge** | Converts raw citizen photos, multilingual voice notes, and text into structured JSON triage, GPS-verified department work orders, and PDF+QR escalation dossiers |
| **Problem Alignment** | Built specifically for Indian municipal workflows (PWD, Electricity, Drainage, Sanitation; EN/HI/PA; 112/101/100/1912 emergency helplines; 50m duplicate detection; L1–L4 SLA escalation) |
| **Code Quality** | Clean modular TypeScript architecture (`config.ts`, `errors.ts`, `prompts.ts`, `parsing.ts`, `fallback.ts`, `gemini.ts`, `adminRoutes.ts`, all < 300 lines; 0 `tsc --noEmit` errors) |
| **Testing** | 76 automated unit, integration, boundary, 30-class adversarial, threat-ID security, WCAG contrast, DB outage, and micro-benchmark tests (`90.15%` lines, `85.03%` branches, `91.94%` funcs; hard 90%/85% CI gate) |
| **Security** | OWASP CSP/headers, `scrypt` + HMAC RBAC, 8-attempt lockout, tiered rate limits, Unicode NFC + zero-width stripping, prototype-pollution guard, recursive log redaction, XML prompt fencing, 0 audit vulns |
| **Accessibility** | WCAG 2.2 AA contrast-verified palette, landmarks, skip link, 3px `:focus-visible`, `scope="col"` tables, `aria-describedby`/`aria-invalid` form hints, `prefers-reduced-motion`, `prefers-contrast: more`, Dark Mode, `A+` Large Text, TTS |
| **Efficiency** | Zero extra runtime deps, singleton Gemini client, 64-entry LRU TTL cache, < 26 ms for 500 local triage runs, < 1 MB repo size |

---

## 19. Demo Scenarios Included

1. **Deep Arterial Pothole** (`Road` • `CRITICAL`) — triggers PWD routing, 24h SLA, and duplicate/hotspot tracking.
2. **Live Exposed Overhead Wires** (`Electrical` • `CRITICAL`) — triggers Emergency Life-Safety Banner (`112 / 1912`) and 2–4h emergency SLA.
3. **Monsoon Waterlogging & Open Manhole** (`Drainage` • `HIGH`) — triggers Water Supply & Sewerage Board routing with suction-tanker dispatch kit.

---

## 20. License

Released under the [MIT License](./LICENSE).
