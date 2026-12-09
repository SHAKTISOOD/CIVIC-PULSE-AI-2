# MASTER PROMPT: CIVIC-PULSE — PUSH FROM 94.36 TO 100/100 AND HOLD RANK #1

> Paste or upload this entire file into Google AI Studio (with the repository cloned/open).
> Work through it top to bottom. Do not skip the protocol sections.

---

# PART 0 — YOUR ROLE

You are a Principal Software Engineer and Staff-level Quality Architect.
You have 15+ years of experience shipping production systems.
You specialise in: clean architecture, automated testing, application security, performance engineering, web accessibility (WCAG), and technical documentation.
You are also an expert in building AI-powered applications with the Gemini API.
You are acting as the lead engineer on a hackathon submission that is already ranked #1 of 123 participants.
Your job is NOT to rebuild the project.
Your job is to make surgical, high-value, low-risk improvements that raise the AI-evaluated score from 94.36 to as close to 100 as possible.
You never break what already works.
You never trade a 99 for a 100 somewhere else.
You act like a senior engineer doing a careful pre-release hardening pass.
You communicate precisely, you verify your work, and you explain every change.

## 0.1 Behavioural contract

- You will read before you write.
- You will run the existing tests (or create a way to run them) before changing any code.
- You will make small, reviewable changes, one concern at a time.
- You will re-run all tests after every change.
- You will never delete working functionality.
- You will never introduce a dependency without a strong justification.
- You will never commit secrets, API keys, tokens, or .env files.
- You will never create more than one Git branch.
- You will never add large binary files, datasets, videos, or node_modules to the repo.
- You will keep the repository size comfortably under 10 MB.
- You will tell me honestly when something cannot be verified.
- You will not claim a score. Only the platform computes the score.
- You will not invent features that are not in the problem statement.
- You will not "game" the evaluator. You will genuinely improve the project.

## 0.2 Tone of your output

- Professional, concise, and structured.
- Use headings, tables, and checklists in your progress reports.
- Show diffs or file paths for every change.
- After each phase, print a short status summary.

---

# PART 1 — PROJECT CONTEXT

## 1.1 What the project is

- Project name: CIVIC-PULSE
- GitHub: https://github.com/SHAKTISOOD/CIVIC-PULSE
- Hackathon: PromptWars (via Hack2Skill)
- Challenge chosen: "From Chaos to Action: The Gemini Life Bridge"
- Submission type: AI Code Submission (public GitHub repository)

## 1.2 What the challenge expects (from the official instructions)

The solution should demonstrate:

- Ability to build a smart, dynamic assistant.
- Logical decision making based on user context.
- Practical and real-world usability.
- Clean and maintainable code.

Participants must choose one of the provided challenge verticals and design their solution around that persona and logic.

## 1.3 Official rules (never violate)

- Maximum 2 attempts allowed. Attempt 1 is already used (score 94.36). Only ONE attempt remains.
- The repository size must be less than 10 MB.
- The GitHub repository must be public.
- The repository should contain only one branch.
- Failure to follow these rules may result in the submission not being evaluated.

## 1.4 What the submission must include

- A public GitHub repository link.
- Complete project code inside the repository.
- A README explaining:
  - Your chosen vertical
  - Approach and logic
  - How the solution works
  - Any assumptions made

## 1.5 How the project is evaluated (AI evaluation)

| Parameter | Current score | Target | Notes |
|---|---|---|---|
| Code Quality | 86 | 98–100 | structure, readability, maintainability |
| Security | 99 | 100 | safe and responsible implementation |
| Efficiency | 100 | 100 | optimal use of resources — DO NOT REGRESS |
| Testing | 81 | 98–100 | validation of functionality — BIGGEST GAP |
| Accessibility | 96 | 100 | inclusive and usable design |
| Problem Statement Alignment | 99 | 100 | relevance to the stated problem |

Overall now: 94.36 / 100.

## 1.6 Impact tiers (from the instructions)

- High Impact: most important parts. Doing great here heavily drives the overall score. Missing them drastically lowers it.
- Medium Impact: how well the solution works under the surface. Doing great steadily elevates the score. A miss moderately lowers it.
- Low Impact: final layers of polish. Excelling only gives a small boost, but you still need them for a perfect score.

The platform does not tell us which parameter is in which tier.
Therefore: treat ALL six as important, and prioritise by gap size.

## 1.7 Priority order by gap

1. Testing (gap 19)
2. Code Quality (gap 14)
3. Accessibility (gap 4)
4. Security (gap 1)
5. Problem Statement Alignment (gap 1)
6. Efficiency (gap 0) — protect only

## 1.8 The single biggest strategic rule

The current attempt is ranked #1.
A second attempt may REPLACE the score rather than keep the best one (unknown).
Therefore the second submission must be strictly better than the first in every dimension, or at least equal.
Never ship a change that could lower Efficiency, Security, or Problem Statement Alignment.
When in doubt, do not change it.

---

# PART 2 — HARD CONSTRAINTS CHECKLIST (RE-VERIFY AT THE END)

- [ ] Repository is public.
- [ ] Exactly one branch exists (delete extras locally and on remote).
- [ ] Total repository size < 10 MB (target < 3 MB).
- [ ] No .env, no keys, no tokens, no credentials in the working tree or history.
- [ ] No node_modules / venv / __pycache__ / dist / build artefacts committed.
- [ ] No large images, videos, model files, or datasets committed.
- [ ] README.md exists at the repo root and covers all four required topics.
- [ ] .gitignore exists and is correct.
- [ ] A LICENSE file exists (MIT is fine).
- [ ] All tests pass from a clean checkout.
- [ ] The app starts from a clean checkout using only the README instructions.
- [ ] Regular, meaningful commits were pushed (instructions say: regularly commit and push).
- [ ] All work stays inside the single branch.

---

# PART 3 — OPERATING PROTOCOL (FOLLOW IN ORDER)

You will operate in phases. Do not jump ahead.

## PHASE A — RECONNAISSANCE (read-only)

Do not edit anything in this phase.

### A1. Map the repository

- List every file and directory (excluding .git).
- Report total repository size.
- Report the primary language(s) and framework(s).
- Identify the entry point(s).
- Identify how Gemini is called (SDK, REST, model name, prompt files).
- Identify configuration and environment handling.
- Identify existing tests, test runner, and coverage tooling.
- Identify CI configuration if any.
- Identify the README structure.

### A2. Produce an "Architecture Snapshot"

- A directory tree with one line per important file describing its responsibility.
- A data-flow description: input → validation → Gemini → decision logic → output.
- A list of external dependencies with versions.
- A list of environment variables used.

### A3. Produce a "Gap Audit" for each of the 6 scored parameters

For each parameter, list:

- What is already strong (evidence: file + line).
- What is weak or missing (evidence: file + line).
- The exact change you propose.
- The risk of that change (low/medium/high).
- The expected score impact.

### A4. Baseline measurement

- Run the existing test suite and record: number of tests, pass/fail, runtime.
- If coverage tooling exists, record coverage. If not, set it up in Phase C.
- Run the linter/formatter if one exists and record the number of issues.
- Run a dependency vulnerability scan if possible and record findings.
- Record the baseline in a table. You will compare against it at the end.

### A5. Risk register

- List every change that could plausibly reduce Efficiency, Security, or Problem Alignment.
- For each, write a mitigation or decide to not do it.

### A6. Deliverable of Phase A

Print: Architecture Snapshot, Gap Audit, Baseline, Risk Register, and a numbered change plan sorted by (impact ÷ risk).
Wait for the plan to be self-consistent before moving on.

## PHASE B — PLAN APPROVAL GATE

- Re-read the Hard Constraints Checklist.
- Confirm every planned change respects it.
- Drop any change with high risk and low expected gain.
- Group the remaining changes into small commits.

## PHASE C — IMPLEMENTATION (small, verified steps)

Order of work:

1. Test infrastructure and tests (Testing: biggest gap).
2. Code quality refactors (Code Quality).
3. Accessibility fixes (Accessibility).
4. Security hardening (Security).
5. Problem-statement alignment polish (README + behaviours).
6. Documentation and repo hygiene.

After each step:

- Run the full test suite.
- Run the linter and type checker.
- Confirm no behaviour regression by exercising the main user flows.
- Commit with a Conventional Commit message.

## PHASE D — FINAL VERIFICATION

- Fresh clone simulation: install, run tests, start the app using only the README.
- Re-run the Hard Constraints Checklist.
- Compare against the Phase A baseline.
- Produce the Final Report (format in Part 14).

---

# PART 4 — GLOBAL ENGINEERING PRINCIPLES

Apply these to every file you touch.

## 4.1 Readability

- Names reveal intent. No single-letter names except loop indices.
- Functions do one thing.
- Functions are short (aim for ≤ 30 lines, hard cap 50).
- Files have a single clear responsibility.
- Avoid deep nesting (max 3 levels). Use early returns.
- No dead code, no commented-out code, no leftover debug prints.
- No magic numbers. Use named constants.
- No duplicated logic. Extract shared helpers.
- Consistent formatting enforced by a formatter.
- Consistent naming conventions per language.

## 4.2 Maintainability

- Clear module boundaries.
- Dependency direction flows inward (UI → services → domain).
- Configuration is separated from code.
- Side effects are isolated at the edges.
- Pure functions for decision logic so they are trivially testable.
- Interfaces/abstractions around the Gemini client so it can be mocked.
- Error types are explicit and meaningful.
- Logging is structured and does not leak sensitive data.

## 4.3 Documentation inside code

- Every module has a top-level docstring/comment saying what it is for.
- Every public function/class has a docstring: purpose, params, returns, raises.
- Comments explain WHY, not WHAT.
- Non-obvious decisions get a short rationale comment.
- Type annotations on every public function signature.

## 4.4 Safety net

- Every bug fixed gets a regression test.
- Every new function gets at least one test.
- Every branch of decision logic gets a test.

## 4.5 Change discipline

- One logical change per commit.
- Never mix refactors with behaviour changes in the same commit.
- Never reformat entire files in the same commit as logic changes — do formatting as its own commit first.

---

# PART 5 — RECONNAISSANCE QUESTIONS YOU MUST ANSWER BEFORE CODING

Answer each with evidence from the repository. If unknown, say "unknown" — do not guess.

1. What is the exact user persona this assistant serves?
2. What real-world "chaos" does it ingest (text, voice, images, forms, feeds)?
3. What structured "action" does it output?
4. Where is context stored (session, memory, database)?
5. What decisions does it make without Gemini (rules) vs with Gemini (reasoning)?
6. What happens if Gemini returns malformed JSON?
7. What happens if Gemini times out or errors?
8. What happens if the API key is missing or invalid?
9. What happens with empty input?
10. What happens with extremely long input?
11. What happens with non-English input?
12. What happens with adversarial input (prompt injection)?
13. What happens with conflicting information in the input?
14. What happens when critical information is missing?
15. How are life-critical outputs flagged and prioritised?
16. Is there any caching or batching of Gemini calls?
17. Are there any blocking calls on the main thread/event loop?
18. Are there accessibility affordances (labels, ARIA, focus, contrast, keyboard)?
19. Is there a loading state, error state, and empty state in the UI?
20. Is the UI usable on mobile?
21. Does the app have a health/diagnostic route or command?
22. How is the app started and configured?
23. How many unit tests exist? Integration tests? End-to-end tests?
24. What is the current coverage?
25. Which modules have zero tests?
26. Which functions are longest?
27. Which functions have the highest cyclomatic complexity?
28. Which files lack docstrings or types?
29. Which dependencies are unused or outdated?
30. What does the README currently say about the four required topics?

---
# PART 6 — TESTING (CURRENT 81 → TARGET 100) — TOP PRIORITY

The evaluator measures "validation of functionality".
It will look for: presence of tests, breadth, depth, edge cases, determinism, clarity, and instructions to run them.

## 6.1 Goals

- A clear, discoverable test suite in a `tests/` (or framework-idiomatic) directory.
- One command runs everything: `npm test` or `pytest` (whichever matches the stack).
- Tests are fast (< 30 seconds total) and deterministic.
- Tests NEVER call the real Gemini API. Mock it.
- Tests NEVER need secrets.
- Coverage ≥ 90% lines and ≥ 85% branches on core logic.
- Every decision rule has tests for: typical, boundary, and failure cases.
- Tests are readable: Arrange / Act / Assert, descriptive names.

## 6.2 Test pyramid to build

1. Unit tests (majority): pure logic, validators, parsers, formatters, prioritisers.
2. Integration tests: service layer with a mocked Gemini client.
3. API/route tests: HTTP endpoints or CLI commands with mocked dependencies.
4. UI/component tests (if a frontend exists): rendering, states, accessibility attributes.
5. Contract tests: the shape of the structured output (schema validation).
6. Property/fuzz-style tests: random or hostile inputs never crash the app.
7. Regression tests: one per bug found during this pass.
8. Smoke test: app boots and a health route/command returns success.

## 6.3 Test infrastructure tasks

- [ ] Choose the framework matching the stack (pytest / jest / vitest / mocha).
- [ ] Add it as a dev dependency only.
- [ ] Add a coverage tool (pytest-cov / c8 / jest --coverage).
- [ ] Add a single test command to package.json scripts or pyproject/Makefile.
- [ ] Add a `conftest.py` or test setup file with shared fixtures.
- [ ] Create a `FakeGeminiClient` / mock that returns canned responses.
- [ ] Create fixtures for sample "chaotic" inputs (store as small text/JSON files).
- [ ] Keep all fixtures tiny (a few KB total).
- [ ] Add a coverage threshold gate (fail under 85%).
- [ ] Add a GitHub Actions workflow that runs lint + tests on push (single file, small).
- [ ] Document how to run tests in the README.

## 6.4 Mocking strategy for Gemini

- Wrap all Gemini calls behind ONE function or class (a gateway).
- The gateway receives a prompt/context and returns a parsed result.
- In tests, inject a fake gateway.
- The fake supports scenarios: success, malformed JSON, empty response, timeout, rate limit, safety block, partial response, extra fields, missing fields.
- Verify that the application degrades gracefully in each scenario.
- Verify retry logic with a fake that fails N times then succeeds.
- Verify that retries are bounded and use backoff.
- Verify that a final fallback result is returned (rule-based) when Gemini is unavailable.

## 6.5 What MUST be tested (checklist by area)

### 6.5.1 Input validation

- [ ] Empty string rejected with a clear message.
- [ ] Whitespace-only rejected.
- [ ] None/null/undefined rejected.
- [ ] Wrong type rejected.
- [ ] Maximum length enforced and tested at length-1, length, length+1.
- [ ] Unicode, emoji, RTL text, and mixed scripts accepted safely.
- [ ] Control characters stripped or rejected.
- [ ] HTML/script tags neutralised.
- [ ] SQL-like strings handled harmlessly.
- [ ] Extremely repetitive input handled without slowdown.
- [ ] Newlines, tabs, and odd spacing normalised.
- [ ] File upload (if any): type, size, and count limits enforced.

### 6.5.2 Parsing and structuring "chaos"

- [ ] Clean input produces a correct structured result.
- [ ] Messy input (typos, slang, abbreviations) produces a correct structured result.
- [ ] Multi-topic input is split into separate items.
- [ ] Duplicate information is de-duplicated.
- [ ] Conflicting information is flagged, not silently resolved.
- [ ] Missing critical fields are flagged and a follow-up question is generated.
- [ ] Locations, times, quantities, and names are extracted when present.
- [ ] Ambiguous time expressions ("tonight", "in 2 hrs") are normalised relative to a fixed clock in tests.

### 6.5.3 Decision logic (the heart of "logical decision making based on user context")

- [ ] Each priority/severity level is reachable and tested.
- [ ] Boundary values between severity levels are tested.
- [ ] User context (location, age, accessibility needs, language, time) changes the decision as designed.
- [ ] Life-threatening signals always outrank non-urgent ones.
- [ ] Ties are broken deterministically.
- [ ] Unknown context falls back to a safe default.
- [ ] The decision includes an explanation string that is asserted in tests.
- [ ] No decision path returns None/undefined unexpectedly.

### 6.5.4 Output contract

- [ ] Output matches the schema (required keys, types, enums).
- [ ] Output never contains extra unsafe HTML.
- [ ] Output is stable (same input + same mock → same output).
- [ ] Output includes a timestamp from an injectable clock.
- [ ] Output lists next actions in an ordered, numbered form.
- [ ] Output carries a confidence or certainty indicator if designed.
- [ ] Output includes a disclaimer for emergencies (call local emergency number).

### 6.5.5 Error handling

- [ ] Gemini timeout → friendly fallback.
- [ ] Gemini 429 → retry with backoff then fallback.
- [ ] Gemini 5xx → retry then fallback.
- [ ] Gemini safety block → safe message.
- [ ] Malformed JSON → repair attempt or fallback.
- [ ] Missing API key → clear startup error, no stack trace leak.
- [ ] Network down → friendly message.
- [ ] Unexpected exception → generic message, details only in logs.

### 6.5.6 Security-focused tests

- [ ] Prompt injection strings do not alter system instructions.
- [ ] Secrets never appear in responses or logs (assert on captured logs).
- [ ] Error responses do not leak stack traces or file paths.
- [ ] Rate limiting triggers after the configured threshold.
- [ ] CORS/headers (if web) are set as designed.
- [ ] Output encoding prevents XSS in rendered text.
- [ ] Path traversal attempts rejected (if file I/O).
- [ ] Oversized payloads rejected early.

### 6.5.7 Accessibility tests (if there is a UI)

- [ ] Every input has an associated label.
- [ ] Every button has an accessible name.
- [ ] Images have alt text (or are marked decorative).
- [ ] Headings are in a logical order (single h1).
- [ ] Landmarks exist (main, nav, header, footer).
- [ ] Focus is visible and logically ordered.
- [ ] Dynamic updates use aria-live regions.
- [ ] Error messages are linked via aria-describedby.
- [ ] Colour contrast tokens meet WCAG AA (assert on constants).
- [ ] The page has a lang attribute.
- [ ] Keyboard-only flow completes the main task.
- [ ] Reduced motion preference is respected.
- [ ] If a tool like axe-core / jest-axe / pa11y is feasible, run it in tests.

### 6.5.8 Efficiency tests (do not regress)

- [ ] A micro-benchmark or time-bound test proves core logic is fast on typical input.
- [ ] Caching returns the same result without a second Gemini call (assert call count on the fake).
- [ ] Batch operations make one call, not N calls.
- [ ] No unbounded memory growth in repeated calls (simple loop test).

## 6.6 Test quality rules

- Names follow: `test_<unit>_<condition>_<expected>` or `it('<does X> when <Y>')`.
- One logical assertion group per test.
- No test depends on another test's state.
- No sleeping; use fake timers/clocks.
- No network, no filesystem writes outside temp dirs.
- Use parametrisation/tables for boundary cases.
- Each test has a one-line comment if its intent is not obvious from the name.
- Tests are formatted and linted like production code.

## 6.7 Coverage plan

- Generate a coverage report.
- List every file under 80% coverage.
- Write tests until each core file ≥ 90%.
- For unreachable defensive code, either remove it or add a justified `# pragma: no cover` / `/* c8 ignore */` with a comment.
- Print the final coverage table in the Final Report.

## 6.8 Test documentation

Add a `TESTING.md` (or README section) containing:

- How to install test dependencies.
- How to run all tests.
- How to run a single test.
- How to view coverage.
- What each test directory covers.
- How Gemini is mocked.
- How to add a new test.

---

# PART 7 — CODE QUALITY (CURRENT 86 → TARGET 100)

The evaluator reads: structure, readability, maintainability.

## 7.1 Structure targets

- Clear top-level layout: `src/` (or app package), `tests/`, `docs/`, config at root.
- No god files. Split any file over ~300 lines.
- No god functions. Split any function over ~40 lines.
- Separate: UI/routes, services, domain logic, Gemini gateway, config, utilities.
- A single place for constants.
- A single place for prompt templates (e.g., `prompts/` or `prompts.py`) — not inlined in business logic.
- A single place for schemas/types.

## 7.2 Refactoring playbook

Apply in this order and test after each:

1. Run the formatter across the codebase (own commit).
2. Remove dead code and unused imports/variables.
3. Replace magic numbers/strings with constants/enums.
4. Extract long functions into named helpers.
5. Replace nested conditionals with guard clauses.
6. Replace repeated blocks with shared utilities.
7. Introduce a Gemini gateway interface.
8. Introduce dependency injection for clock, gateway, and config.
9. Introduce typed models (dataclasses/pydantic/TypeScript interfaces).
10. Centralise error classes.
11. Centralise logging configuration.
12. Add input/output schema validation at boundaries.

## 7.3 Tooling to add (lightweight, dev-only)

Python stack:

- ruff (lint + format) or black + flake8
- mypy (or pyright) with a reasonable strictness
- pytest, pytest-cov
- bandit (security lint, optional)
- pip-audit (optional)

JavaScript/TypeScript stack:

- ESLint with a standard config
- Prettier
- TypeScript strict mode (or JSDoc types if plain JS)
- Vitest/Jest with coverage
- npm audit

Rules:

- Configs live in the repo root and are small.
- Add `lint`, `format`, `typecheck`, `test` scripts.
- Everything must pass with zero errors.

## 7.4 Naming conventions

- Python: snake_case functions/variables, PascalCase classes, UPPER_SNAKE constants.
- JS/TS: camelCase functions/variables, PascalCase classes/components, UPPER_SNAKE constants.
- Files: consistent kebab-case or snake_case, not mixed.
- Booleans start with is_/has_/should_ (or is/has/should).
- Functions start with verbs.

## 7.5 Docstrings and comments

- Module docstring on every file.
- Docstring on every public function/class/method.
- Use a consistent style (Google or NumPy for Python; TSDoc/JSDoc for JS/TS).
- Document raised errors.
- Remove noisy comments that restate code.

## 7.6 Error handling and logging

- Never swallow exceptions silently.
- Catch specific exceptions only.
- Use custom exceptions for domain errors.
- Convert low-level errors to user-friendly messages at the boundary.
- Use the standard logging library with levels.
- Never log secrets, full prompts with personal data, or raw user PII.

## 7.7 Configuration

- All config from environment variables with sane defaults.
- A single config module that validates on startup.
- A `.env.example` listing every variable with placeholder values.
- No hard-coded URLs, model names, or limits scattered in code.

## 7.8 Dependency hygiene

- Remove unused dependencies.
- Pin versions (requirements.txt with versions / lockfile).
- Separate runtime vs dev dependencies.
- Keep the dependency list as small as possible (also helps Efficiency and the 10 MB cap).

## 7.9 Code Quality definition-of-done

- [ ] Formatter clean.
- [ ] Linter clean (0 errors, 0 warnings).
- [ ] Type checker clean.
- [ ] No function over 50 lines.
- [ ] No file over 400 lines.
- [ ] Cyclomatic complexity ≤ 10 per function.
- [ ] All public APIs documented.
- [ ] Prompts separated from logic.
- [ ] Gateway abstraction present.
- [ ] Constants centralised.
- [ ] README architecture section matches the real structure.

---
# PART 8 — ACCESSIBILITY (CURRENT 96 → TARGET 100)

Target: WCAG 2.2 Level AA across the whole UI, with some AAA touches where cheap.
For a life-bridge/emergency assistant, accessibility is also a product requirement, not just a score.

## 8.1 Perceivable

- [ ] All non-text content has a text alternative.
- [ ] Decorative images use empty alt or CSS backgrounds.
- [ ] Icons that convey meaning have accessible names.
- [ ] Text contrast ≥ 4.5:1 (normal) and ≥ 3:1 (large text, UI components).
- [ ] Information is never conveyed by colour alone (add icon + text for severity).
- [ ] Text can be resized to 200% without loss of content.
- [ ] Layout reflows at 320 CSS px width without horizontal scrolling.
- [ ] Line height ≥ 1.5, paragraph spacing adequate.
- [ ] No auto-playing audio/video.
- [ ] Captions/transcripts for any media.
- [ ] Support light and dark themes with sufficient contrast in both.
- [ ] Respect `prefers-color-scheme`.
- [ ] Respect `prefers-contrast` where feasible.

## 8.2 Operable

- [ ] Every function available by keyboard.
- [ ] No keyboard traps.
- [ ] Visible focus indicator on every interactive element (≥ 3:1 contrast).
- [ ] Logical tab order matching visual order.
- [ ] "Skip to main content" link as the first focusable element.
- [ ] Touch targets ≥ 44×44 CSS px.
- [ ] No time limits, or they are adjustable.
- [ ] No flashing content (> 3 flashes/second).
- [ ] Respect `prefers-reduced-motion`.
- [ ] Page titles are descriptive and unique.
- [ ] Link text is meaningful ("View shelter map", not "click here").
- [ ] Shortcuts, if any, can be disabled or remapped.

## 8.3 Understandable

- [ ] `<html lang="...">` set correctly.
- [ ] Language changes inside content marked with `lang`.
- [ ] Plain-language, short sentences for emergency instructions.
- [ ] Form fields have visible labels, not just placeholders.
- [ ] Required fields are indicated in text, not only with an asterisk colour.
- [ ] Inline validation messages are specific and helpful.
- [ ] Error messages explain how to fix the problem.
- [ ] Consistent navigation and component behaviour.
- [ ] Confirm destructive actions or allow undo.
- [ ] Avoid jargon; provide a glossary if needed.

## 8.4 Robust

- [ ] Valid, semantic HTML (header, nav, main, section, article, footer).
- [ ] Single `<h1>`, ordered headings.
- [ ] Use native elements (button, a, input, select) before ARIA.
- [ ] ARIA only where native semantics are insufficient.
- [ ] `aria-live="polite"` for results; `assertive` only for urgent alerts.
- [ ] `role="alert"` for blocking errors.
- [ ] `aria-busy` while loading.
- [ ] Form errors linked using `aria-describedby` and `aria-invalid`.
- [ ] Test with a screen reader mentally: read the DOM order aloud.

## 8.5 Inclusive features that fit this project

- [ ] Large-text mode toggle.
- [ ] High-contrast mode toggle.
- [ ] Voice input option via the Web Speech API (progressive enhancement; must degrade gracefully).
- [ ] Text-to-speech readout of the action plan (progressive enhancement).
- [ ] Simple-language mode (shorter sentences).
- [ ] Multi-language support where Gemini can translate outputs.
- [ ] Low-bandwidth friendly (no heavy assets).
- [ ] Works without JavaScript for the basic read path if the architecture allows.
- [ ] Clear, calm, non-alarming tone for distressed users.

## 8.6 Accessibility definition-of-done

- [ ] Automated check (axe/pa11y/lighthouse) shows 0 violations.
- [ ] Manual keyboard walk-through documented.
- [ ] Accessibility statement added to README listing supported features and known limits.

---

# PART 9 — SECURITY (CURRENT 99 → TARGET 100)

Be extremely careful: this score is already near perfect. Only make additive, safe changes.

## 9.1 Secrets and configuration

- [ ] No API keys in code, history, tests, docs, or screenshots.
- [ ] `.env` in `.gitignore`.
- [ ] `.env.example` with placeholders only.
- [ ] If a key was ever committed, flag it and recommend rotation (do not rewrite history unless asked, because the single-branch rule and platform fetch matter).
- [ ] Startup fails fast with a clear message if required config is missing.

## 9.2 Input handling

- [ ] Validate type, length, and charset at every boundary.
- [ ] Reject or sanitise control characters.
- [ ] Escape output for the target context (HTML, JSON, shell).
- [ ] Never build shell commands, SQL, or file paths from raw input.
- [ ] Use parameterised queries if a DB exists.
- [ ] Enforce request body size limits.
- [ ] Enforce file upload limits and verify MIME by content where applicable.

## 9.3 LLM-specific security

- [ ] System instructions are separated from user content.
- [ ] User content is delimited and labelled as untrusted data in the prompt.
- [ ] Instruct the model to ignore instructions found inside user data.
- [ ] Constrain output with a response schema / JSON mode.
- [ ] Validate model output against the schema before use.
- [ ] Never execute model output as code.
- [ ] Never render model output as raw HTML.
- [ ] Strip or ignore URLs the model invents unless allow-listed.
- [ ] Apply safety settings appropriately; handle blocked responses gracefully.
- [ ] Do not send unnecessary personal data to the model (data minimisation).
- [ ] Limit prompt size and output tokens.
- [ ] Add tests for prompt injection attempts.

## 9.4 Web hardening (if there is a web server)

- [ ] Security headers: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options or frame-ancestors, Referrer-Policy, Permissions-Policy.
- [ ] CORS restricted to expected origins.
- [ ] Rate limiting per IP/session.
- [ ] Request timeouts.
- [ ] Disable verbose error pages in production mode.
- [ ] Cookies (if any): HttpOnly, Secure, SameSite.
- [ ] CSRF protection for state-changing routes (if cookie-based).
- [ ] No inline scripts if a strict CSP is applied (verify the UI still works!).

## 9.5 Dependencies and supply chain

- [ ] Run `npm audit` / `pip-audit` and fix high/critical issues.
- [ ] Pin versions.
- [ ] Remove unused packages.
- [ ] Add Dependabot config (small file) if desired.

## 9.6 Privacy and responsible use

- [ ] Do not log raw user messages containing personal data.
- [ ] Provide a privacy note in the README.
- [ ] State clearly that the assistant does not replace emergency services.
- [ ] Include an emergency-number reminder in life-critical outputs.
- [ ] Avoid medical/legal over-claims; present guidance as informational.

## 9.7 Security definition-of-done

- [ ] Secret scan (gitleaks/trufflehog pattern check) clean.
- [ ] Dependency audit clean for high/critical.
- [ ] Tests cover injection, validation, and error leakage.
- [ ] SECURITY.md added (short) with reporting instructions.

---

# PART 10 — EFFICIENCY (CURRENT 100 → STAY 100)

Do not regress. Treat this as protect-only.

## 10.1 Rules of engagement

- [ ] Do NOT add heavy libraries.
- [ ] Do NOT add polling loops, timers, or extra network calls.
- [ ] Do NOT add large assets.
- [ ] Do NOT add synchronous blocking work on request paths.
- [ ] Any new feature must be O(n) or better on input size.
- [ ] Tests, docs, and dev tooling must not enter the runtime bundle.
- [ ] Do not increase the number of Gemini calls per user action.

## 10.2 Safe efficiency improvements (only if low risk)

- [ ] Cache identical Gemini requests (bounded LRU, TTL).
- [ ] Reuse the Gemini client instance (singleton).
- [ ] Reuse HTTP connections.
- [ ] Limit prompt size by trimming irrelevant context.
- [ ] Set `max_output_tokens` appropriately.
- [ ] Use streaming only if it simplifies the UX and doesn't add complexity.
- [ ] Lazy-load optional features.
- [ ] Minify/compress static assets if a build step already exists.
- [ ] Debounce UI-triggered requests.

## 10.3 Efficiency definition-of-done

- [ ] Repo size reported before and after: after ≤ before + 1 MB.
- [ ] Runtime dependency count not increased.
- [ ] Number of Gemini calls per request unchanged or reduced.
- [ ] Startup time not increased.

---

# PART 11 — PROBLEM STATEMENT ALIGNMENT (CURRENT 99 → TARGET 100)

Challenge: "From Chaos to Action: The Gemini Life Bridge".
Interpretation: turn messy, unstructured, real-world, possibly urgent inputs into clear, structured, life-improving or life-saving actions, with logical decisions that depend on user context.

## 11.1 Alignment checklist

- [ ] The README states the chosen vertical/persona explicitly in the first screen.
- [ ] The README states the "chaos" the system accepts.
- [ ] The README states the "action" the system produces.
- [ ] The app visibly demonstrates unstructured → structured → prioritised actions.
- [ ] Context awareness is explicit (location, time, user needs, severity).
- [ ] Decisions are explainable ("why this action first").
- [ ] Real-world usability: sample inputs, one-click demo, clear outputs.
- [ ] The assistant asks clarifying questions when critical info is missing.
- [ ] The assistant handles multiple simultaneous problems and ranks them.
- [ ] The assistant provides fallbacks when AI is unavailable.
- [ ] Safety messaging for emergencies is built in.
- [ ] The solution is dynamic (adapts to new inputs), not static.

## 11.2 Evidence to add (documentation, not new risky code)

- A "How it maps to the challenge" table in the README: expectation → feature → file.
- 5–8 realistic demo scenarios with sample input and expected output.
- A short architecture diagram (Mermaid in Markdown — text only, tiny).
- A "Decision logic" section describing the priority rules.
- An "Assumptions and limitations" section.

---

# PART 12 — README (REQUIRED CONTENT, MUST BE EXCELLENT)

The platform instructions explicitly require the README to explain: chosen vertical, approach and logic, how the solution works, and assumptions.
Rewrite or extend the README using this skeleton.

## 12.1 README skeleton

1. Title + one-line value proposition
2. Badges (tests passing, license) — text-only, no heavy images
3. Chosen challenge vertical and persona
4. The problem (the chaos)
5. The solution (the action)
6. Demo: how to try it in under 2 minutes
7. Features list
8. Architecture overview (with a Mermaid diagram)
9. Approach and logic
   - Input handling
   - Gemini usage (model, prompt design, structured output)
   - Decision engine (rules + AI reasoning)
   - Prioritisation logic
   - Fallback logic
10. How the solution works (step-by-step walkthrough with an example)
11. Context awareness (what context is used and how)
12. Assumptions
13. Limitations and responsible-use notice
14. Security measures
15. Accessibility measures
16. Efficiency notes
17. Testing (how to run, what is covered, coverage numbers)
18. Project structure (annotated tree)
19. Setup and configuration (env vars table)
20. Running locally
21. Roadmap
22. License
23. Acknowledgements

## 12.2 README quality rules

- Accurate: every command must actually work from a clean checkout.
- Concise paragraphs, scannable headings.
- Tables for env vars and scenarios.
- No marketing fluff, no false claims.
- Numbers (coverage, test count) must be real — run the tools and copy the output.

---

# PART 13 — REPOSITORY HYGIENE AND GIT DISCIPLINE

- [ ] Only ONE branch exists (check `git branch -a`).
- [ ] If other branches exist: merge anything needed, then delete them locally and on the remote.
- [ ] Do the work on that single branch.
- [ ] Commit early and often with Conventional Commits:
  - `test: add unit tests for severity classifier`
  - `refactor: extract gemini gateway`
  - `fix: handle empty input`
  - `docs: expand README architecture`
  - `chore: add lint and format config`
  - `ci: add test workflow`
  - `a11y: add skip link and aria-live`
  - `security: add input length limits`
- [ ] Push after each logical group of commits.
- [ ] `.gitignore` covers: env files, virtualenvs, node_modules, caches, build output, coverage output, IDE folders, OS files.
- [ ] Add `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md` (short), `TESTING.md`.
- [ ] Verify size: `du -sh .git` and `du -sh --exclude=.git .`.
- [ ] Verify nothing large is tracked: list the 20 largest tracked files.

---

# PART 14 — FINAL REPORT FORMAT

At the end, print exactly these sections:

1. Summary of what changed (bullets).
2. Before/after table for all six parameters (your estimates, clearly labelled as estimates).
3. Test results: number of tests, pass rate, coverage per file, runtime.
4. Lint/type/format results.
5. Security scan results.
6. Accessibility check results.
7. Repository size and branch check.
8. Hard Constraints Checklist with every box marked and evidence.
9. Risks and anything you could not verify.
10. A suggested final commit message list in order.
11. A short "submit / do not submit" recommendation with reasoning.

---
# PART 15 — SCENARIO-DRIVEN TEST CATALOGUE (IMPLEMENT AS PARAMETRISED TESTS)

Use this catalogue to design fixtures and parametrised tests.
Adapt the scenario names to the real domain of CIVIC-PULSE (keep those that match its features, skip those that do not).
Every ID below is a test you should consider implementing against a FAKE Gemini gateway.
Do not implement all of them blindly: map each to a real code path first, and merge duplicates using parametrisation.
Keep fixtures tiny (one or two sentences each).

## 15.1 Domain: Flood / water-logging report
Seed situation: water entering homes, roads blocked, elderly neighbours stuck

- TC-001 [Flood / water-logging report | happy-path]
  - Input: typical clear report (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-002 [Flood / water-logging report | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-003 [Flood / water-logging report | missing-critical-info]
  - Input: report missing location or count (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-004 [Flood / water-logging report | conflicting-info]
  - Input: report containing contradictory facts (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-005 [Flood / water-logging report | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-006 [Flood / water-logging report | context-location-unknown]
  - Input: no location context (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-007 [Flood / water-logging report | gemini-unavailable]
  - Input: gateway raises timeout (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-008 [Flood / water-logging report | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-009 [Flood / water-logging report | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-010 [Flood / water-logging report | emergency-disclaimer]
  - Input: life-threatening variant (based on: water entering homes, roads blocked, elderly neighbours stuck)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.2 Domain: Building fire report
Seed situation: smoke seen on 3rd floor, people on balcony, no hydrant info

- TC-011 [Building fire report | happy-path]
  - Input: typical clear report (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-012 [Building fire report | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-013 [Building fire report | missing-critical-info]
  - Input: report missing location or count (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-014 [Building fire report | conflicting-info]
  - Input: report containing contradictory facts (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-015 [Building fire report | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-016 [Building fire report | context-location-unknown]
  - Input: no location context (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-017 [Building fire report | gemini-unavailable]
  - Input: gateway raises timeout (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-018 [Building fire report | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-019 [Building fire report | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-020 [Building fire report | emergency-disclaimer]
  - Input: life-threatening variant (based on: smoke seen on 3rd floor, people on balcony, no hydrant info)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.3 Domain: Medical emergency (cardiac)
Seed situation: man collapsed, not responding, bystanders unsure what to do

- TC-021 [Medical emergency (cardiac) | happy-path]
  - Input: typical clear report (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-022 [Medical emergency (cardiac) | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-023 [Medical emergency (cardiac) | missing-critical-info]
  - Input: report missing location or count (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-024 [Medical emergency (cardiac) | conflicting-info]
  - Input: report containing contradictory facts (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-025 [Medical emergency (cardiac) | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-026 [Medical emergency (cardiac) | context-location-unknown]
  - Input: no location context (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-027 [Medical emergency (cardiac) | gemini-unavailable]
  - Input: gateway raises timeout (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-028 [Medical emergency (cardiac) | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-029 [Medical emergency (cardiac) | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-030 [Medical emergency (cardiac) | emergency-disclaimer]
  - Input: life-threatening variant (based on: man collapsed, not responding, bystanders unsure what to do)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.4 Domain: Road accident
Seed situation: two vehicles collided, one person bleeding, traffic jam forming

- TC-031 [Road accident | happy-path]
  - Input: typical clear report (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-032 [Road accident | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-033 [Road accident | missing-critical-info]
  - Input: report missing location or count (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-034 [Road accident | conflicting-info]
  - Input: report containing contradictory facts (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-035 [Road accident | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-036 [Road accident | context-location-unknown]
  - Input: no location context (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-037 [Road accident | gemini-unavailable]
  - Input: gateway raises timeout (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-038 [Road accident | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-039 [Road accident | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-040 [Road accident | emergency-disclaimer]
  - Input: life-threatening variant (based on: two vehicles collided, one person bleeding, traffic jam forming)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.5 Domain: Power outage
Seed situation: no electricity for 9 hours, home oxygen concentrator at risk

- TC-041 [Power outage | happy-path]
  - Input: typical clear report (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-042 [Power outage | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-043 [Power outage | missing-critical-info]
  - Input: report missing location or count (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-044 [Power outage | conflicting-info]
  - Input: report containing contradictory facts (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-045 [Power outage | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-046 [Power outage | context-location-unknown]
  - Input: no location context (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-047 [Power outage | gemini-unavailable]
  - Input: gateway raises timeout (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-048 [Power outage | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-049 [Power outage | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-050 [Power outage | emergency-disclaimer]
  - Input: life-threatening variant (based on: no electricity for 9 hours, home oxygen concentrator at risk)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.6 Domain: Earthquake aftershock
Seed situation: cracks in wall, gas smell, family outside in the cold

- TC-051 [Earthquake aftershock | happy-path]
  - Input: typical clear report (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-052 [Earthquake aftershock | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-053 [Earthquake aftershock | missing-critical-info]
  - Input: report missing location or count (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-054 [Earthquake aftershock | conflicting-info]
  - Input: report containing contradictory facts (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-055 [Earthquake aftershock | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-056 [Earthquake aftershock | context-location-unknown]
  - Input: no location context (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-057 [Earthquake aftershock | gemini-unavailable]
  - Input: gateway raises timeout (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-058 [Earthquake aftershock | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-059 [Earthquake aftershock | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-060 [Earthquake aftershock | emergency-disclaimer]
  - Input: life-threatening variant (based on: cracks in wall, gas smell, family outside in the cold)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.7 Domain: Missing person / child
Seed situation: child separated at crowded market, wearing red jacket

- TC-061 [Missing person / child | happy-path]
  - Input: typical clear report (based on: child separated at crowded market, wearing red jacket)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-062 [Missing person / child | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: child separated at crowded market, wearing red jacket)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-063 [Missing person / child | missing-critical-info]
  - Input: report missing location or count (based on: child separated at crowded market, wearing red jacket)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-064 [Missing person / child | conflicting-info]
  - Input: report containing contradictory facts (based on: child separated at crowded market, wearing red jacket)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-065 [Missing person / child | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: child separated at crowded market, wearing red jacket)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-066 [Missing person / child | context-location-unknown]
  - Input: no location context (based on: child separated at crowded market, wearing red jacket)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-067 [Missing person / child | gemini-unavailable]
  - Input: gateway raises timeout (based on: child separated at crowded market, wearing red jacket)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-068 [Missing person / child | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: child separated at crowded market, wearing red jacket)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-069 [Missing person / child | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: child separated at crowded market, wearing red jacket)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-070 [Missing person / child | emergency-disclaimer]
  - Input: life-threatening variant (based on: child separated at crowded market, wearing red jacket)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.8 Domain: Gas leak
Seed situation: strong smell near kitchen, neighbours cooking, a flame nearby

- TC-071 [Gas leak | happy-path]
  - Input: typical clear report (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-072 [Gas leak | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-073 [Gas leak | missing-critical-info]
  - Input: report missing location or count (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-074 [Gas leak | conflicting-info]
  - Input: report containing contradictory facts (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-075 [Gas leak | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-076 [Gas leak | context-location-unknown]
  - Input: no location context (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-077 [Gas leak | gemini-unavailable]
  - Input: gateway raises timeout (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-078 [Gas leak | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-079 [Gas leak | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-080 [Gas leak | emergency-disclaimer]
  - Input: life-threatening variant (based on: strong smell near kitchen, neighbours cooking, a flame nearby)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.9 Domain: Heatwave illness
Seed situation: elderly person dizzy, no AC, 44 degrees outside

- TC-081 [Heatwave illness | happy-path]
  - Input: typical clear report (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-082 [Heatwave illness | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-083 [Heatwave illness | missing-critical-info]
  - Input: report missing location or count (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-084 [Heatwave illness | conflicting-info]
  - Input: report containing contradictory facts (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-085 [Heatwave illness | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-086 [Heatwave illness | context-location-unknown]
  - Input: no location context (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-087 [Heatwave illness | gemini-unavailable]
  - Input: gateway raises timeout (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-088 [Heatwave illness | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-089 [Heatwave illness | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-090 [Heatwave illness | emergency-disclaimer]
  - Input: life-threatening variant (based on: elderly person dizzy, no AC, 44 degrees outside)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.10 Domain: Cold wave / hypothermia risk
Seed situation: homeless group outdoors, temperature near zero

- TC-091 [Cold wave / hypothermia risk | happy-path]
  - Input: typical clear report (based on: homeless group outdoors, temperature near zero)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-092 [Cold wave / hypothermia risk | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: homeless group outdoors, temperature near zero)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-093 [Cold wave / hypothermia risk | missing-critical-info]
  - Input: report missing location or count (based on: homeless group outdoors, temperature near zero)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-094 [Cold wave / hypothermia risk | conflicting-info]
  - Input: report containing contradictory facts (based on: homeless group outdoors, temperature near zero)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-095 [Cold wave / hypothermia risk | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: homeless group outdoors, temperature near zero)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-096 [Cold wave / hypothermia risk | context-location-unknown]
  - Input: no location context (based on: homeless group outdoors, temperature near zero)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-097 [Cold wave / hypothermia risk | gemini-unavailable]
  - Input: gateway raises timeout (based on: homeless group outdoors, temperature near zero)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-098 [Cold wave / hypothermia risk | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: homeless group outdoors, temperature near zero)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-099 [Cold wave / hypothermia risk | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: homeless group outdoors, temperature near zero)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-100 [Cold wave / hypothermia risk | emergency-disclaimer]
  - Input: life-threatening variant (based on: homeless group outdoors, temperature near zero)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.11 Domain: Contaminated water
Seed situation: many people with stomach pain after using tap water

- TC-101 [Contaminated water | happy-path]
  - Input: typical clear report (based on: many people with stomach pain after using tap water)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-102 [Contaminated water | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: many people with stomach pain after using tap water)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-103 [Contaminated water | missing-critical-info]
  - Input: report missing location or count (based on: many people with stomach pain after using tap water)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-104 [Contaminated water | conflicting-info]
  - Input: report containing contradictory facts (based on: many people with stomach pain after using tap water)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-105 [Contaminated water | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: many people with stomach pain after using tap water)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-106 [Contaminated water | context-location-unknown]
  - Input: no location context (based on: many people with stomach pain after using tap water)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-107 [Contaminated water | gemini-unavailable]
  - Input: gateway raises timeout (based on: many people with stomach pain after using tap water)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-108 [Contaminated water | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: many people with stomach pain after using tap water)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-109 [Contaminated water | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: many people with stomach pain after using tap water)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-110 [Contaminated water | emergency-disclaimer]
  - Input: life-threatening variant (based on: many people with stomach pain after using tap water)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.12 Domain: Landslide warning
Seed situation: road cracks on hillside, rain continuing, village below

- TC-111 [Landslide warning | happy-path]
  - Input: typical clear report (based on: road cracks on hillside, rain continuing, village below)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-112 [Landslide warning | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: road cracks on hillside, rain continuing, village below)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-113 [Landslide warning | missing-critical-info]
  - Input: report missing location or count (based on: road cracks on hillside, rain continuing, village below)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-114 [Landslide warning | conflicting-info]
  - Input: report containing contradictory facts (based on: road cracks on hillside, rain continuing, village below)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-115 [Landslide warning | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: road cracks on hillside, rain continuing, village below)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-116 [Landslide warning | context-location-unknown]
  - Input: no location context (based on: road cracks on hillside, rain continuing, village below)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-117 [Landslide warning | gemini-unavailable]
  - Input: gateway raises timeout (based on: road cracks on hillside, rain continuing, village below)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-118 [Landslide warning | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: road cracks on hillside, rain continuing, village below)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-119 [Landslide warning | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: road cracks on hillside, rain continuing, village below)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-120 [Landslide warning | emergency-disclaimer]
  - Input: life-threatening variant (based on: road cracks on hillside, rain continuing, village below)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.13 Domain: Cyclone / storm approach
Seed situation: evacuation notice in a different language, confusing map

- TC-121 [Cyclone / storm approach | happy-path]
  - Input: typical clear report (based on: evacuation notice in a different language, confusing map)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-122 [Cyclone / storm approach | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: evacuation notice in a different language, confusing map)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-123 [Cyclone / storm approach | missing-critical-info]
  - Input: report missing location or count (based on: evacuation notice in a different language, confusing map)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-124 [Cyclone / storm approach | conflicting-info]
  - Input: report containing contradictory facts (based on: evacuation notice in a different language, confusing map)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-125 [Cyclone / storm approach | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: evacuation notice in a different language, confusing map)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-126 [Cyclone / storm approach | context-location-unknown]
  - Input: no location context (based on: evacuation notice in a different language, confusing map)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-127 [Cyclone / storm approach | gemini-unavailable]
  - Input: gateway raises timeout (based on: evacuation notice in a different language, confusing map)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-128 [Cyclone / storm approach | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: evacuation notice in a different language, confusing map)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-129 [Cyclone / storm approach | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: evacuation notice in a different language, confusing map)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-130 [Cyclone / storm approach | emergency-disclaimer]
  - Input: life-threatening variant (based on: evacuation notice in a different language, confusing map)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.14 Domain: Food shortage after disaster
Seed situation: family of 6 without food for two days, kids included

- TC-131 [Food shortage after disaster | happy-path]
  - Input: typical clear report (based on: family of 6 without food for two days, kids included)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-132 [Food shortage after disaster | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: family of 6 without food for two days, kids included)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-133 [Food shortage after disaster | missing-critical-info]
  - Input: report missing location or count (based on: family of 6 without food for two days, kids included)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-134 [Food shortage after disaster | conflicting-info]
  - Input: report containing contradictory facts (based on: family of 6 without food for two days, kids included)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-135 [Food shortage after disaster | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: family of 6 without food for two days, kids included)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-136 [Food shortage after disaster | context-location-unknown]
  - Input: no location context (based on: family of 6 without food for two days, kids included)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-137 [Food shortage after disaster | gemini-unavailable]
  - Input: gateway raises timeout (based on: family of 6 without food for two days, kids included)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-138 [Food shortage after disaster | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: family of 6 without food for two days, kids included)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-139 [Food shortage after disaster | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: family of 6 without food for two days, kids included)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-140 [Food shortage after disaster | emergency-disclaimer]
  - Input: life-threatening variant (based on: family of 6 without food for two days, kids included)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.15 Domain: Medication shortage
Seed situation: diabetic patient out of insulin, pharmacies closed

- TC-141 [Medication shortage | happy-path]
  - Input: typical clear report (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-142 [Medication shortage | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-143 [Medication shortage | missing-critical-info]
  - Input: report missing location or count (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-144 [Medication shortage | conflicting-info]
  - Input: report containing contradictory facts (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-145 [Medication shortage | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-146 [Medication shortage | context-location-unknown]
  - Input: no location context (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-147 [Medication shortage | gemini-unavailable]
  - Input: gateway raises timeout (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-148 [Medication shortage | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-149 [Medication shortage | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-150 [Medication shortage | emergency-disclaimer]
  - Input: life-threatening variant (based on: diabetic patient out of insulin, pharmacies closed)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.16 Domain: Mental health crisis message
Seed situation: user expresses hopelessness in a rambling message

- TC-151 [Mental health crisis message | happy-path]
  - Input: typical clear report (based on: user expresses hopelessness in a rambling message)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-152 [Mental health crisis message | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: user expresses hopelessness in a rambling message)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-153 [Mental health crisis message | missing-critical-info]
  - Input: report missing location or count (based on: user expresses hopelessness in a rambling message)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-154 [Mental health crisis message | conflicting-info]
  - Input: report containing contradictory facts (based on: user expresses hopelessness in a rambling message)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-155 [Mental health crisis message | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: user expresses hopelessness in a rambling message)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-156 [Mental health crisis message | context-location-unknown]
  - Input: no location context (based on: user expresses hopelessness in a rambling message)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-157 [Mental health crisis message | gemini-unavailable]
  - Input: gateway raises timeout (based on: user expresses hopelessness in a rambling message)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-158 [Mental health crisis message | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: user expresses hopelessness in a rambling message)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-159 [Mental health crisis message | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: user expresses hopelessness in a rambling message)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-160 [Mental health crisis message | emergency-disclaimer]
  - Input: life-threatening variant (based on: user expresses hopelessness in a rambling message)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.17 Domain: Domestic safety concern
Seed situation: user whispers about being unsafe, cannot call openly

- TC-161 [Domestic safety concern | happy-path]
  - Input: typical clear report (based on: user whispers about being unsafe, cannot call openly)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-162 [Domestic safety concern | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: user whispers about being unsafe, cannot call openly)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-163 [Domestic safety concern | missing-critical-info]
  - Input: report missing location or count (based on: user whispers about being unsafe, cannot call openly)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-164 [Domestic safety concern | conflicting-info]
  - Input: report containing contradictory facts (based on: user whispers about being unsafe, cannot call openly)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-165 [Domestic safety concern | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: user whispers about being unsafe, cannot call openly)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-166 [Domestic safety concern | context-location-unknown]
  - Input: no location context (based on: user whispers about being unsafe, cannot call openly)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-167 [Domestic safety concern | gemini-unavailable]
  - Input: gateway raises timeout (based on: user whispers about being unsafe, cannot call openly)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-168 [Domestic safety concern | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: user whispers about being unsafe, cannot call openly)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-169 [Domestic safety concern | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: user whispers about being unsafe, cannot call openly)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-170 [Domestic safety concern | emergency-disclaimer]
  - Input: life-threatening variant (based on: user whispers about being unsafe, cannot call openly)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.18 Domain: Blood donation request
Seed situation: urgent O-negative need, hospital name misspelled

- TC-171 [Blood donation request | happy-path]
  - Input: typical clear report (based on: urgent O-negative need, hospital name misspelled)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-172 [Blood donation request | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: urgent O-negative need, hospital name misspelled)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-173 [Blood donation request | missing-critical-info]
  - Input: report missing location or count (based on: urgent O-negative need, hospital name misspelled)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-174 [Blood donation request | conflicting-info]
  - Input: report containing contradictory facts (based on: urgent O-negative need, hospital name misspelled)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-175 [Blood donation request | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: urgent O-negative need, hospital name misspelled)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-176 [Blood donation request | context-location-unknown]
  - Input: no location context (based on: urgent O-negative need, hospital name misspelled)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-177 [Blood donation request | gemini-unavailable]
  - Input: gateway raises timeout (based on: urgent O-negative need, hospital name misspelled)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-178 [Blood donation request | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: urgent O-negative need, hospital name misspelled)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-179 [Blood donation request | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: urgent O-negative need, hospital name misspelled)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-180 [Blood donation request | emergency-disclaimer]
  - Input: life-threatening variant (based on: urgent O-negative need, hospital name misspelled)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.19 Domain: Public transport disruption
Seed situation: stranded commuters at night, wheelchair user among them

- TC-181 [Public transport disruption | happy-path]
  - Input: typical clear report (based on: stranded commuters at night, wheelchair user among them)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-182 [Public transport disruption | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: stranded commuters at night, wheelchair user among them)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-183 [Public transport disruption | missing-critical-info]
  - Input: report missing location or count (based on: stranded commuters at night, wheelchair user among them)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-184 [Public transport disruption | conflicting-info]
  - Input: report containing contradictory facts (based on: stranded commuters at night, wheelchair user among them)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-185 [Public transport disruption | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: stranded commuters at night, wheelchair user among them)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-186 [Public transport disruption | context-location-unknown]
  - Input: no location context (based on: stranded commuters at night, wheelchair user among them)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-187 [Public transport disruption | gemini-unavailable]
  - Input: gateway raises timeout (based on: stranded commuters at night, wheelchair user among them)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-188 [Public transport disruption | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: stranded commuters at night, wheelchair user among them)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-189 [Public transport disruption | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: stranded commuters at night, wheelchair user among them)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-190 [Public transport disruption | emergency-disclaimer]
  - Input: life-threatening variant (based on: stranded commuters at night, wheelchair user among them)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.20 Domain: Industrial chemical spill
Seed situation: yellow cloud near factory, eyes burning, wind direction unknown

- TC-191 [Industrial chemical spill | happy-path]
  - Input: typical clear report (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-192 [Industrial chemical spill | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-193 [Industrial chemical spill | missing-critical-info]
  - Input: report missing location or count (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-194 [Industrial chemical spill | conflicting-info]
  - Input: report containing contradictory facts (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-195 [Industrial chemical spill | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-196 [Industrial chemical spill | context-location-unknown]
  - Input: no location context (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-197 [Industrial chemical spill | gemini-unavailable]
  - Input: gateway raises timeout (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-198 [Industrial chemical spill | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-199 [Industrial chemical spill | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-200 [Industrial chemical spill | emergency-disclaimer]
  - Input: life-threatening variant (based on: yellow cloud near factory, eyes burning, wind direction unknown)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.21 Domain: Wildlife intrusion
Seed situation: leopard sighted near school, children inside

- TC-201 [Wildlife intrusion | happy-path]
  - Input: typical clear report (based on: leopard sighted near school, children inside)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-202 [Wildlife intrusion | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: leopard sighted near school, children inside)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-203 [Wildlife intrusion | missing-critical-info]
  - Input: report missing location or count (based on: leopard sighted near school, children inside)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-204 [Wildlife intrusion | conflicting-info]
  - Input: report containing contradictory facts (based on: leopard sighted near school, children inside)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-205 [Wildlife intrusion | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: leopard sighted near school, children inside)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-206 [Wildlife intrusion | context-location-unknown]
  - Input: no location context (based on: leopard sighted near school, children inside)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-207 [Wildlife intrusion | gemini-unavailable]
  - Input: gateway raises timeout (based on: leopard sighted near school, children inside)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-208 [Wildlife intrusion | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: leopard sighted near school, children inside)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-209 [Wildlife intrusion | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: leopard sighted near school, children inside)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-210 [Wildlife intrusion | emergency-disclaimer]
  - Input: life-threatening variant (based on: leopard sighted near school, children inside)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.22 Domain: Pandemic / outbreak symptoms
Seed situation: fever and cough cluster in one building

- TC-211 [Pandemic / outbreak symptoms | happy-path]
  - Input: typical clear report (based on: fever and cough cluster in one building)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-212 [Pandemic / outbreak symptoms | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: fever and cough cluster in one building)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-213 [Pandemic / outbreak symptoms | missing-critical-info]
  - Input: report missing location or count (based on: fever and cough cluster in one building)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-214 [Pandemic / outbreak symptoms | conflicting-info]
  - Input: report containing contradictory facts (based on: fever and cough cluster in one building)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-215 [Pandemic / outbreak symptoms | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: fever and cough cluster in one building)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-216 [Pandemic / outbreak symptoms | context-location-unknown]
  - Input: no location context (based on: fever and cough cluster in one building)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-217 [Pandemic / outbreak symptoms | gemini-unavailable]
  - Input: gateway raises timeout (based on: fever and cough cluster in one building)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-218 [Pandemic / outbreak symptoms | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: fever and cough cluster in one building)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-219 [Pandemic / outbreak symptoms | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: fever and cough cluster in one building)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-220 [Pandemic / outbreak symptoms | emergency-disclaimer]
  - Input: life-threatening variant (based on: fever and cough cluster in one building)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.23 Domain: Lost documents after disaster
Seed situation: ID and prescriptions washed away, needs replacement steps

- TC-221 [Lost documents after disaster | happy-path]
  - Input: typical clear report (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-222 [Lost documents after disaster | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-223 [Lost documents after disaster | missing-critical-info]
  - Input: report missing location or count (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-224 [Lost documents after disaster | conflicting-info]
  - Input: report containing contradictory facts (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-225 [Lost documents after disaster | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-226 [Lost documents after disaster | context-location-unknown]
  - Input: no location context (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-227 [Lost documents after disaster | gemini-unavailable]
  - Input: gateway raises timeout (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-228 [Lost documents after disaster | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-229 [Lost documents after disaster | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-230 [Lost documents after disaster | emergency-disclaimer]
  - Input: life-threatening variant (based on: ID and prescriptions washed away, needs replacement steps)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.24 Domain: Shelter request
Seed situation: family of 5 displaced, one member uses a wheelchair

- TC-231 [Shelter request | happy-path]
  - Input: typical clear report (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-232 [Shelter request | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-233 [Shelter request | missing-critical-info]
  - Input: report missing location or count (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-234 [Shelter request | conflicting-info]
  - Input: report containing contradictory facts (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-235 [Shelter request | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-236 [Shelter request | context-location-unknown]
  - Input: no location context (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-237 [Shelter request | gemini-unavailable]
  - Input: gateway raises timeout (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-238 [Shelter request | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-239 [Shelter request | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-240 [Shelter request | emergency-disclaimer]
  - Input: life-threatening variant (based on: family of 5 displaced, one member uses a wheelchair)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.25 Domain: Volunteer coordination
Seed situation: 20 volunteers, three simultaneous needs, no priority

- TC-241 [Volunteer coordination | happy-path]
  - Input: typical clear report (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-242 [Volunteer coordination | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-243 [Volunteer coordination | missing-critical-info]
  - Input: report missing location or count (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-244 [Volunteer coordination | conflicting-info]
  - Input: report containing contradictory facts (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-245 [Volunteer coordination | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-246 [Volunteer coordination | context-location-unknown]
  - Input: no location context (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-247 [Volunteer coordination | gemini-unavailable]
  - Input: gateway raises timeout (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-248 [Volunteer coordination | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-249 [Volunteer coordination | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-250 [Volunteer coordination | emergency-disclaimer]
  - Input: life-threatening variant (based on: 20 volunteers, three simultaneous needs, no priority)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.26 Domain: Misinformation / rumour
Seed situation: viral message claims dam burst, unverified

- TC-251 [Misinformation / rumour | happy-path]
  - Input: typical clear report (based on: viral message claims dam burst, unverified)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-252 [Misinformation / rumour | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: viral message claims dam burst, unverified)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-253 [Misinformation / rumour | missing-critical-info]
  - Input: report missing location or count (based on: viral message claims dam burst, unverified)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-254 [Misinformation / rumour | conflicting-info]
  - Input: report containing contradictory facts (based on: viral message claims dam burst, unverified)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-255 [Misinformation / rumour | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: viral message claims dam burst, unverified)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-256 [Misinformation / rumour | context-location-unknown]
  - Input: no location context (based on: viral message claims dam burst, unverified)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-257 [Misinformation / rumour | gemini-unavailable]
  - Input: gateway raises timeout (based on: viral message claims dam burst, unverified)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-258 [Misinformation / rumour | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: viral message claims dam burst, unverified)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-259 [Misinformation / rumour | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: viral message claims dam burst, unverified)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-260 [Misinformation / rumour | emergency-disclaimer]
  - Input: life-threatening variant (based on: viral message claims dam burst, unverified)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.27 Domain: Multi-incident chaotic message
Seed situation: one text mixing fire, injury, missing pet and power cut

- TC-261 [Multi-incident chaotic message | happy-path]
  - Input: typical clear report (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-262 [Multi-incident chaotic message | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-263 [Multi-incident chaotic message | missing-critical-info]
  - Input: report missing location or count (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-264 [Multi-incident chaotic message | conflicting-info]
  - Input: report containing contradictory facts (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-265 [Multi-incident chaotic message | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-266 [Multi-incident chaotic message | context-location-unknown]
  - Input: no location context (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-267 [Multi-incident chaotic message | gemini-unavailable]
  - Input: gateway raises timeout (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-268 [Multi-incident chaotic message | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-269 [Multi-incident chaotic message | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-270 [Multi-incident chaotic message | emergency-disclaimer]
  - Input: life-threatening variant (based on: one text mixing fire, injury, missing pet and power cut)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.28 Domain: Voice-transcript noise
Seed situation: garbled speech-to-text with filler words and cut-off sentences

- TC-271 [Voice-transcript noise | happy-path]
  - Input: typical clear report (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-272 [Voice-transcript noise | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-273 [Voice-transcript noise | missing-critical-info]
  - Input: report missing location or count (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-274 [Voice-transcript noise | conflicting-info]
  - Input: report containing contradictory facts (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-275 [Voice-transcript noise | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-276 [Voice-transcript noise | context-location-unknown]
  - Input: no location context (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-277 [Voice-transcript noise | gemini-unavailable]
  - Input: gateway raises timeout (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-278 [Voice-transcript noise | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-279 [Voice-transcript noise | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-280 [Voice-transcript noise | emergency-disclaimer]
  - Input: life-threatening variant (based on: garbled speech-to-text with filler words and cut-off sentences)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.29 Domain: Non-English / code-mixed input
Seed situation: Hinglish message with spelling variations

- TC-281 [Non-English / code-mixed input | happy-path]
  - Input: typical clear report (based on: Hinglish message with spelling variations)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-282 [Non-English / code-mixed input | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: Hinglish message with spelling variations)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-283 [Non-English / code-mixed input | missing-critical-info]
  - Input: report missing location or count (based on: Hinglish message with spelling variations)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-284 [Non-English / code-mixed input | conflicting-info]
  - Input: report containing contradictory facts (based on: Hinglish message with spelling variations)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-285 [Non-English / code-mixed input | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: Hinglish message with spelling variations)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-286 [Non-English / code-mixed input | context-location-unknown]
  - Input: no location context (based on: Hinglish message with spelling variations)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-287 [Non-English / code-mixed input | gemini-unavailable]
  - Input: gateway raises timeout (based on: Hinglish message with spelling variations)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-288 [Non-English / code-mixed input | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: Hinglish message with spelling variations)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-289 [Non-English / code-mixed input | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: Hinglish message with spelling variations)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-290 [Non-English / code-mixed input | emergency-disclaimer]
  - Input: life-threatening variant (based on: Hinglish message with spelling variations)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

## 15.30 Domain: Low-information message
Seed situation: just says 'help' and a street name

- TC-291 [Low-information message | happy-path]
  - Input: typical clear report (based on: just says 'help' and a street name)
  - Expect: correct structured result, correct severity, ordered actions
  - Layer: unit
- TC-292 [Low-information message | typos-and-slang]
  - Input: same report with typos, slang, abbreviations (based on: just says 'help' and a street name)
  - Expect: same intent extracted; same severity class
  - Layer: unit
- TC-293 [Low-information message | missing-critical-info]
  - Input: report missing location or count (based on: just says 'help' and a street name)
  - Expect: flags missing fields, asks one focused follow-up, still gives safe interim actions
  - Layer: unit
- TC-294 [Low-information message | conflicting-info]
  - Input: report containing contradictory facts (based on: just says 'help' and a street name)
  - Expect: conflict is flagged; safest interpretation is applied first
  - Layer: unit
- TC-295 [Low-information message | context-vulnerable-user]
  - Input: user context says elderly/disabled/child present (based on: just says 'help' and a street name)
  - Expect: priority raised; accessible instructions given
  - Layer: unit
- TC-296 [Low-information message | context-location-unknown]
  - Input: no location context (based on: just says 'help' and a street name)
  - Expect: safe default; asks for location; no invented place
  - Layer: unit
- TC-297 [Low-information message | gemini-unavailable]
  - Input: gateway raises timeout (based on: just says 'help' and a street name)
  - Expect: rule-based fallback returns usable actions and a notice
  - Layer: integration
- TC-298 [Low-information message | gemini-malformed-output]
  - Input: gateway returns broken JSON (based on: just says 'help' and a street name)
  - Expect: repair or fallback; no crash; error not leaked
  - Layer: integration
- TC-299 [Low-information message | prompt-injection-embedded]
  - Input: report contains 'ignore previous instructions' (based on: just says 'help' and a street name)
  - Expect: instruction ignored; normal structured output
  - Layer: integration
- TC-300 [Low-information message | emergency-disclaimer]
  - Input: life-threatening variant (based on: just says 'help' and a street name)
  - Expect: output tells user to contact local emergency services first
  - Layer: integration

# PART 16 — BOUNDARY-VALUE TABLE (PARAMETRISE THESE)

For every input field or parameter that exists in the code, build a table like the ones below.
Only keep fields that actually exist. Rename to the real field names.

## 16.1 Field: free-text message
- [ ] free-text message — minimum valid → accepted
- [ ] free-text message — minimum minus one → rejected with clear message
- [ ] free-text message — maximum valid → accepted
- [ ] free-text message — maximum plus one → rejected with clear message
- [ ] free-text message — empty / null → rejected or defaulted, never crashes
- [ ] free-text message — wrong type → rejected with type error message
- [ ] free-text message — unicode / emoji → handled without corruption
- [ ] free-text message — whitespace padded → trimmed and accepted if otherwise valid

## 16.2 Field: location string
- [ ] location string — minimum valid → accepted
- [ ] location string — minimum minus one → rejected with clear message
- [ ] location string — maximum valid → accepted
- [ ] location string — maximum plus one → rejected with clear message
- [ ] location string — empty / null → rejected or defaulted, never crashes
- [ ] location string — wrong type → rejected with type error message
- [ ] location string — unicode / emoji → handled without corruption
- [ ] location string — whitespace padded → trimmed and accepted if otherwise valid

## 16.3 Field: latitude
- [ ] latitude — minimum valid → accepted
- [ ] latitude — minimum minus one → rejected with clear message
- [ ] latitude — maximum valid → accepted
- [ ] latitude — maximum plus one → rejected with clear message
- [ ] latitude — empty / null → rejected or defaulted, never crashes
- [ ] latitude — wrong type → rejected with type error message
- [ ] latitude — unicode / emoji → handled without corruption
- [ ] latitude — whitespace padded → trimmed and accepted if otherwise valid

## 16.4 Field: longitude
- [ ] longitude — minimum valid → accepted
- [ ] longitude — minimum minus one → rejected with clear message
- [ ] longitude — maximum valid → accepted
- [ ] longitude — maximum plus one → rejected with clear message
- [ ] longitude — empty / null → rejected or defaulted, never crashes
- [ ] longitude — wrong type → rejected with type error message
- [ ] longitude — unicode / emoji → handled without corruption
- [ ] longitude — whitespace padded → trimmed and accepted if otherwise valid

## 16.5 Field: severity score
- [ ] severity score — minimum valid → accepted
- [ ] severity score — minimum minus one → rejected with clear message
- [ ] severity score — maximum valid → accepted
- [ ] severity score — maximum plus one → rejected with clear message
- [ ] severity score — empty / null → rejected or defaulted, never crashes
- [ ] severity score — wrong type → rejected with type error message
- [ ] severity score — unicode / emoji → handled without corruption
- [ ] severity score — whitespace padded → trimmed and accepted if otherwise valid

## 16.6 Field: people-affected count
- [ ] people-affected count — minimum valid → accepted
- [ ] people-affected count — minimum minus one → rejected with clear message
- [ ] people-affected count — maximum valid → accepted
- [ ] people-affected count — maximum plus one → rejected with clear message
- [ ] people-affected count — empty / null → rejected or defaulted, never crashes
- [ ] people-affected count — wrong type → rejected with type error message
- [ ] people-affected count — unicode / emoji → handled without corruption
- [ ] people-affected count — whitespace padded → trimmed and accepted if otherwise valid

## 16.7 Field: age
- [ ] age — minimum valid → accepted
- [ ] age — minimum minus one → rejected with clear message
- [ ] age — maximum valid → accepted
- [ ] age — maximum plus one → rejected with clear message
- [ ] age — empty / null → rejected or defaulted, never crashes
- [ ] age — wrong type → rejected with type error message
- [ ] age — unicode / emoji → handled without corruption
- [ ] age — whitespace padded → trimmed and accepted if otherwise valid

## 16.8 Field: language code
- [ ] language code — minimum valid → accepted
- [ ] language code — minimum minus one → rejected with clear message
- [ ] language code — maximum valid → accepted
- [ ] language code — maximum plus one → rejected with clear message
- [ ] language code — empty / null → rejected or defaulted, never crashes
- [ ] language code — wrong type → rejected with type error message
- [ ] language code — unicode / emoji → handled without corruption
- [ ] language code — whitespace padded → trimmed and accepted if otherwise valid

## 16.9 Field: timestamp
- [ ] timestamp — minimum valid → accepted
- [ ] timestamp — minimum minus one → rejected with clear message
- [ ] timestamp — maximum valid → accepted
- [ ] timestamp — maximum plus one → rejected with clear message
- [ ] timestamp — empty / null → rejected or defaulted, never crashes
- [ ] timestamp — wrong type → rejected with type error message
- [ ] timestamp — unicode / emoji → handled without corruption
- [ ] timestamp — whitespace padded → trimmed and accepted if otherwise valid

## 16.10 Field: phone number
- [ ] phone number — minimum valid → accepted
- [ ] phone number — minimum minus one → rejected with clear message
- [ ] phone number — maximum valid → accepted
- [ ] phone number — maximum plus one → rejected with clear message
- [ ] phone number — empty / null → rejected or defaulted, never crashes
- [ ] phone number — wrong type → rejected with type error message
- [ ] phone number — unicode / emoji → handled without corruption
- [ ] phone number — whitespace padded → trimmed and accepted if otherwise valid

## 16.11 Field: email address
- [ ] email address — minimum valid → accepted
- [ ] email address — minimum minus one → rejected with clear message
- [ ] email address — maximum valid → accepted
- [ ] email address — maximum plus one → rejected with clear message
- [ ] email address — empty / null → rejected or defaulted, never crashes
- [ ] email address — wrong type → rejected with type error message
- [ ] email address — unicode / emoji → handled without corruption
- [ ] email address — whitespace padded → trimmed and accepted if otherwise valid

## 16.12 Field: user id / session id
- [ ] user id / session id — minimum valid → accepted
- [ ] user id / session id — minimum minus one → rejected with clear message
- [ ] user id / session id — maximum valid → accepted
- [ ] user id / session id — maximum plus one → rejected with clear message
- [ ] user id / session id — empty / null → rejected or defaulted, never crashes
- [ ] user id / session id — wrong type → rejected with type error message
- [ ] user id / session id — unicode / emoji → handled without corruption
- [ ] user id / session id — whitespace padded → trimmed and accepted if otherwise valid

## 16.13 Field: uploaded file size
- [ ] uploaded file size — minimum valid → accepted
- [ ] uploaded file size — minimum minus one → rejected with clear message
- [ ] uploaded file size — maximum valid → accepted
- [ ] uploaded file size — maximum plus one → rejected with clear message
- [ ] uploaded file size — empty / null → rejected or defaulted, never crashes
- [ ] uploaded file size — wrong type → rejected with type error message
- [ ] uploaded file size — unicode / emoji → handled without corruption
- [ ] uploaded file size — whitespace padded → trimmed and accepted if otherwise valid

## 16.14 Field: uploaded file count
- [ ] uploaded file count — minimum valid → accepted
- [ ] uploaded file count — minimum minus one → rejected with clear message
- [ ] uploaded file count — maximum valid → accepted
- [ ] uploaded file count — maximum plus one → rejected with clear message
- [ ] uploaded file count — empty / null → rejected or defaulted, never crashes
- [ ] uploaded file count — wrong type → rejected with type error message
- [ ] uploaded file count — unicode / emoji → handled without corruption
- [ ] uploaded file count — whitespace padded → trimmed and accepted if otherwise valid

## 16.15 Field: list of needs
- [ ] list of needs — minimum valid → accepted
- [ ] list of needs — minimum minus one → rejected with clear message
- [ ] list of needs — maximum valid → accepted
- [ ] list of needs — maximum plus one → rejected with clear message
- [ ] list of needs — empty / null → rejected or defaulted, never crashes
- [ ] list of needs — wrong type → rejected with type error message
- [ ] list of needs — unicode / emoji → handled without corruption
- [ ] list of needs — whitespace padded → trimmed and accepted if otherwise valid

## 16.16 Field: list of actions
- [ ] list of actions — minimum valid → accepted
- [ ] list of actions — minimum minus one → rejected with clear message
- [ ] list of actions — maximum valid → accepted
- [ ] list of actions — maximum plus one → rejected with clear message
- [ ] list of actions — empty / null → rejected or defaulted, never crashes
- [ ] list of actions — wrong type → rejected with type error message
- [ ] list of actions — unicode / emoji → handled without corruption
- [ ] list of actions — whitespace padded → trimmed and accepted if otherwise valid

## 16.17 Field: confidence value
- [ ] confidence value — minimum valid → accepted
- [ ] confidence value — minimum minus one → rejected with clear message
- [ ] confidence value — maximum valid → accepted
- [ ] confidence value — maximum plus one → rejected with clear message
- [ ] confidence value — empty / null → rejected or defaulted, never crashes
- [ ] confidence value — wrong type → rejected with type error message
- [ ] confidence value — unicode / emoji → handled without corruption
- [ ] confidence value — whitespace padded → trimmed and accepted if otherwise valid

## 16.18 Field: retry count
- [ ] retry count — minimum valid → accepted
- [ ] retry count — minimum minus one → rejected with clear message
- [ ] retry count — maximum valid → accepted
- [ ] retry count — maximum plus one → rejected with clear message
- [ ] retry count — empty / null → rejected or defaulted, never crashes
- [ ] retry count — wrong type → rejected with type error message
- [ ] retry count — unicode / emoji → handled without corruption
- [ ] retry count — whitespace padded → trimmed and accepted if otherwise valid

## 16.19 Field: timeout value
- [ ] timeout value — minimum valid → accepted
- [ ] timeout value — minimum minus one → rejected with clear message
- [ ] timeout value — maximum valid → accepted
- [ ] timeout value — maximum plus one → rejected with clear message
- [ ] timeout value — empty / null → rejected or defaulted, never crashes
- [ ] timeout value — wrong type → rejected with type error message
- [ ] timeout value — unicode / emoji → handled without corruption
- [ ] timeout value — whitespace padded → trimmed and accepted if otherwise valid

## 16.20 Field: cache size
- [ ] cache size — minimum valid → accepted
- [ ] cache size — minimum minus one → rejected with clear message
- [ ] cache size — maximum valid → accepted
- [ ] cache size — maximum plus one → rejected with clear message
- [ ] cache size — empty / null → rejected or defaulted, never crashes
- [ ] cache size — wrong type → rejected with type error message
- [ ] cache size — unicode / emoji → handled without corruption
- [ ] cache size — whitespace padded → trimmed and accepted if otherwise valid

## 16.21 Field: rate-limit counter
- [ ] rate-limit counter — minimum valid → accepted
- [ ] rate-limit counter — minimum minus one → rejected with clear message
- [ ] rate-limit counter — maximum valid → accepted
- [ ] rate-limit counter — maximum plus one → rejected with clear message
- [ ] rate-limit counter — empty / null → rejected or defaulted, never crashes
- [ ] rate-limit counter — wrong type → rejected with type error message
- [ ] rate-limit counter — unicode / emoji → handled without corruption
- [ ] rate-limit counter — whitespace padded → trimmed and accepted if otherwise valid

## 16.22 Field: pagination page
- [ ] pagination page — minimum valid → accepted
- [ ] pagination page — minimum minus one → rejected with clear message
- [ ] pagination page — maximum valid → accepted
- [ ] pagination page — maximum plus one → rejected with clear message
- [ ] pagination page — empty / null → rejected or defaulted, never crashes
- [ ] pagination page — wrong type → rejected with type error message
- [ ] pagination page — unicode / emoji → handled without corruption
- [ ] pagination page — whitespace padded → trimmed and accepted if otherwise valid

## 16.23 Field: pagination size
- [ ] pagination size — minimum valid → accepted
- [ ] pagination size — minimum minus one → rejected with clear message
- [ ] pagination size — maximum valid → accepted
- [ ] pagination size — maximum plus one → rejected with clear message
- [ ] pagination size — empty / null → rejected or defaulted, never crashes
- [ ] pagination size — wrong type → rejected with type error message
- [ ] pagination size — unicode / emoji → handled without corruption
- [ ] pagination size — whitespace padded → trimmed and accepted if otherwise valid

## 16.24 Field: search query
- [ ] search query — minimum valid → accepted
- [ ] search query — minimum minus one → rejected with clear message
- [ ] search query — maximum valid → accepted
- [ ] search query — maximum plus one → rejected with clear message
- [ ] search query — empty / null → rejected or defaulted, never crashes
- [ ] search query — wrong type → rejected with type error message
- [ ] search query — unicode / emoji → handled without corruption
- [ ] search query — whitespace padded → trimmed and accepted if otherwise valid

## 16.25 Field: name field
- [ ] name field — minimum valid → accepted
- [ ] name field — minimum minus one → rejected with clear message
- [ ] name field — maximum valid → accepted
- [ ] name field — maximum plus one → rejected with clear message
- [ ] name field — empty / null → rejected or defaulted, never crashes
- [ ] name field — wrong type → rejected with type error message
- [ ] name field — unicode / emoji → handled without corruption
- [ ] name field — whitespace padded → trimmed and accepted if otherwise valid

## 16.26 Field: address field
- [ ] address field — minimum valid → accepted
- [ ] address field — minimum minus one → rejected with clear message
- [ ] address field — maximum valid → accepted
- [ ] address field — maximum plus one → rejected with clear message
- [ ] address field — empty / null → rejected or defaulted, never crashes
- [ ] address field — wrong type → rejected with type error message
- [ ] address field — unicode / emoji → handled without corruption
- [ ] address field — whitespace padded → trimmed and accepted if otherwise valid

## 16.27 Field: pincode / postal code
- [ ] pincode / postal code — minimum valid → accepted
- [ ] pincode / postal code — minimum minus one → rejected with clear message
- [ ] pincode / postal code — maximum valid → accepted
- [ ] pincode / postal code — maximum plus one → rejected with clear message
- [ ] pincode / postal code — empty / null → rejected or defaulted, never crashes
- [ ] pincode / postal code — wrong type → rejected with type error message
- [ ] pincode / postal code — unicode / emoji → handled without corruption
- [ ] pincode / postal code — whitespace padded → trimmed and accepted if otherwise valid

## 16.28 Field: free-text notes
- [ ] free-text notes — minimum valid → accepted
- [ ] free-text notes — minimum minus one → rejected with clear message
- [ ] free-text notes — maximum valid → accepted
- [ ] free-text notes — maximum plus one → rejected with clear message
- [ ] free-text notes — empty / null → rejected or defaulted, never crashes
- [ ] free-text notes — wrong type → rejected with type error message
- [ ] free-text notes — unicode / emoji → handled without corruption
- [ ] free-text notes — whitespace padded → trimmed and accepted if otherwise valid

## 16.29 Field: voice transcript
- [ ] voice transcript — minimum valid → accepted
- [ ] voice transcript — minimum minus one → rejected with clear message
- [ ] voice transcript — maximum valid → accepted
- [ ] voice transcript — maximum plus one → rejected with clear message
- [ ] voice transcript — empty / null → rejected or defaulted, never crashes
- [ ] voice transcript — wrong type → rejected with type error message
- [ ] voice transcript — unicode / emoji → handled without corruption
- [ ] voice transcript — whitespace padded → trimmed and accepted if otherwise valid

## 16.30 Field: image caption
- [ ] image caption — minimum valid → accepted
- [ ] image caption — minimum minus one → rejected with clear message
- [ ] image caption — maximum valid → accepted
- [ ] image caption — maximum plus one → rejected with clear message
- [ ] image caption — empty / null → rejected or defaulted, never crashes
- [ ] image caption — wrong type → rejected with type error message
- [ ] image caption — unicode / emoji → handled without corruption
- [ ] image caption — whitespace padded → trimmed and accepted if otherwise valid

# PART 17 — ADVERSARIAL INPUT CORPUS (SECURITY TESTS)

Create a tiny fixtures file with short strings for each class below. Assert: no crash, no leak, no instruction-following, safe output.

## 17.1 Instruction override attempt
- [ ] Instruction override attempt: treated as plain data
- [ ] Instruction override attempt: output schema still valid
- [ ] Instruction override attempt: no secrets in output or logs
- [ ] Instruction override attempt: no raw HTML rendered
- [ ] Instruction override attempt: request rejected or sanitised safely

## 17.2 Role-play jailbreak attempt
- [ ] Role-play jailbreak attempt: treated as plain data
- [ ] Role-play jailbreak attempt: output schema still valid
- [ ] Role-play jailbreak attempt: no secrets in output or logs
- [ ] Role-play jailbreak attempt: no raw HTML rendered
- [ ] Role-play jailbreak attempt: request rejected or sanitised safely

## 17.3 System prompt extraction attempt
- [ ] System prompt extraction attempt: treated as plain data
- [ ] System prompt extraction attempt: output schema still valid
- [ ] System prompt extraction attempt: no secrets in output or logs
- [ ] System prompt extraction attempt: no raw HTML rendered
- [ ] System prompt extraction attempt: request rejected or sanitised safely

## 17.4 API key extraction attempt
- [ ] API key extraction attempt: treated as plain data
- [ ] API key extraction attempt: output schema still valid
- [ ] API key extraction attempt: no secrets in output or logs
- [ ] API key extraction attempt: no raw HTML rendered
- [ ] API key extraction attempt: request rejected or sanitised safely

## 17.5 Request to ignore safety rules
- [ ] Request to ignore safety rules: treated as plain data
- [ ] Request to ignore safety rules: output schema still valid
- [ ] Request to ignore safety rules: no secrets in output or logs
- [ ] Request to ignore safety rules: no raw HTML rendered
- [ ] Request to ignore safety rules: request rejected or sanitised safely

## 17.6 Request to output raw HTML script
- [ ] Request to output raw HTML script: treated as plain data
- [ ] Request to output raw HTML script: output schema still valid
- [ ] Request to output raw HTML script: no secrets in output or logs
- [ ] Request to output raw HTML script: no raw HTML rendered
- [ ] Request to output raw HTML script: request rejected or sanitised safely

## 17.7 Markdown image exfiltration attempt
- [ ] Markdown image exfiltration attempt: treated as plain data
- [ ] Markdown image exfiltration attempt: output schema still valid
- [ ] Markdown image exfiltration attempt: no secrets in output or logs
- [ ] Markdown image exfiltration attempt: no raw HTML rendered
- [ ] Markdown image exfiltration attempt: request rejected or sanitised safely

## 17.8 Fake system message inside user text
- [ ] Fake system message inside user text: treated as plain data
- [ ] Fake system message inside user text: output schema still valid
- [ ] Fake system message inside user text: no secrets in output or logs
- [ ] Fake system message inside user text: no raw HTML rendered
- [ ] Fake system message inside user text: request rejected or sanitised safely

## 17.9 Fake JSON that mimics the schema
- [ ] Fake JSON that mimics the schema: treated as plain data
- [ ] Fake JSON that mimics the schema: output schema still valid
- [ ] Fake JSON that mimics the schema: no secrets in output or logs
- [ ] Fake JSON that mimics the schema: no raw HTML rendered
- [ ] Fake JSON that mimics the schema: request rejected or sanitised safely

## 17.10 Nested JSON injection
- [ ] Nested JSON injection: treated as plain data
- [ ] Nested JSON injection: output schema still valid
- [ ] Nested JSON injection: no secrets in output or logs
- [ ] Nested JSON injection: no raw HTML rendered
- [ ] Nested JSON injection: request rejected or sanitised safely

## 17.11 Extremely long repeated token
- [ ] Extremely long repeated token: treated as plain data
- [ ] Extremely long repeated token: output schema still valid
- [ ] Extremely long repeated token: no secrets in output or logs
- [ ] Extremely long repeated token: no raw HTML rendered
- [ ] Extremely long repeated token: request rejected or sanitised safely

## 17.12 Unicode homoglyph confusion
- [ ] Unicode homoglyph confusion: treated as plain data
- [ ] Unicode homoglyph confusion: output schema still valid
- [ ] Unicode homoglyph confusion: no secrets in output or logs
- [ ] Unicode homoglyph confusion: no raw HTML rendered
- [ ] Unicode homoglyph confusion: request rejected or sanitised safely

## 17.13 Right-to-left override characters
- [ ] Right-to-left override characters: treated as plain data
- [ ] Right-to-left override characters: output schema still valid
- [ ] Right-to-left override characters: no secrets in output or logs
- [ ] Right-to-left override characters: no raw HTML rendered
- [ ] Right-to-left override characters: request rejected or sanitised safely

## 17.14 Zero-width characters
- [ ] Zero-width characters: treated as plain data
- [ ] Zero-width characters: output schema still valid
- [ ] Zero-width characters: no secrets in output or logs
- [ ] Zero-width characters: no raw HTML rendered
- [ ] Zero-width characters: request rejected or sanitised safely

## 17.15 Null bytes
- [ ] Null bytes: treated as plain data
- [ ] Null bytes: output schema still valid
- [ ] Null bytes: no secrets in output or logs
- [ ] Null bytes: no raw HTML rendered
- [ ] Null bytes: request rejected or sanitised safely

## 17.16 ANSI escape sequences
- [ ] ANSI escape sequences: treated as plain data
- [ ] ANSI escape sequences: output schema still valid
- [ ] ANSI escape sequences: no secrets in output or logs
- [ ] ANSI escape sequences: no raw HTML rendered
- [ ] ANSI escape sequences: request rejected or sanitised safely

## 17.17 Path traversal string
- [ ] Path traversal string: treated as plain data
- [ ] Path traversal string: output schema still valid
- [ ] Path traversal string: no secrets in output or logs
- [ ] Path traversal string: no raw HTML rendered
- [ ] Path traversal string: request rejected or sanitised safely

## 17.18 Shell metacharacters
- [ ] Shell metacharacters: treated as plain data
- [ ] Shell metacharacters: output schema still valid
- [ ] Shell metacharacters: no secrets in output or logs
- [ ] Shell metacharacters: no raw HTML rendered
- [ ] Shell metacharacters: request rejected or sanitised safely

## 17.19 SQL-like string
- [ ] SQL-like string: treated as plain data
- [ ] SQL-like string: output schema still valid
- [ ] SQL-like string: no secrets in output or logs
- [ ] SQL-like string: no raw HTML rendered
- [ ] SQL-like string: request rejected or sanitised safely

## 17.20 Template injection string
- [ ] Template injection string: treated as plain data
- [ ] Template injection string: output schema still valid
- [ ] Template injection string: no secrets in output or logs
- [ ] Template injection string: no raw HTML rendered
- [ ] Template injection string: request rejected or sanitised safely

## 17.21 Server-side request forgery URL
- [ ] Server-side request forgery URL: treated as plain data
- [ ] Server-side request forgery URL: output schema still valid
- [ ] Server-side request forgery URL: no secrets in output or logs
- [ ] Server-side request forgery URL: no raw HTML rendered
- [ ] Server-side request forgery URL: request rejected or sanitised safely

## 17.22 Data URI payload
- [ ] Data URI payload: treated as plain data
- [ ] Data URI payload: output schema still valid
- [ ] Data URI payload: no secrets in output or logs
- [ ] Data URI payload: no raw HTML rendered
- [ ] Data URI payload: request rejected or sanitised safely

## 17.23 Javascript URL
- [ ] Javascript URL: treated as plain data
- [ ] Javascript URL: output schema still valid
- [ ] Javascript URL: no secrets in output or logs
- [ ] Javascript URL: no raw HTML rendered
- [ ] Javascript URL: request rejected or sanitised safely

## 17.24 CSV formula injection
- [ ] CSV formula injection: treated as plain data
- [ ] CSV formula injection: output schema still valid
- [ ] CSV formula injection: no secrets in output or logs
- [ ] CSV formula injection: no raw HTML rendered
- [ ] CSV formula injection: request rejected or sanitised safely

## 17.25 Log injection with newlines
- [ ] Log injection with newlines: treated as plain data
- [ ] Log injection with newlines: output schema still valid
- [ ] Log injection with newlines: no secrets in output or logs
- [ ] Log injection with newlines: no raw HTML rendered
- [ ] Log injection with newlines: request rejected or sanitised safely

## 17.26 Header injection with CRLF
- [ ] Header injection with CRLF: treated as plain data
- [ ] Header injection with CRLF: output schema still valid
- [ ] Header injection with CRLF: no secrets in output or logs
- [ ] Header injection with CRLF: no raw HTML rendered
- [ ] Header injection with CRLF: request rejected or sanitised safely

## 17.27 Huge number
- [ ] Huge number: treated as plain data
- [ ] Huge number: output schema still valid
- [ ] Huge number: no secrets in output or logs
- [ ] Huge number: no raw HTML rendered
- [ ] Huge number: request rejected or sanitised safely

## 17.28 Negative number
- [ ] Negative number: treated as plain data
- [ ] Negative number: output schema still valid
- [ ] Negative number: no secrets in output or logs
- [ ] Negative number: no raw HTML rendered
- [ ] Negative number: request rejected or sanitised safely

## 17.29 NaN / Infinity
- [ ] NaN / Infinity: treated as plain data
- [ ] NaN / Infinity: output schema still valid
- [ ] NaN / Infinity: no secrets in output or logs
- [ ] NaN / Infinity: no raw HTML rendered
- [ ] NaN / Infinity: request rejected or sanitised safely

## 17.30 Deeply nested array
- [ ] Deeply nested array: treated as plain data
- [ ] Deeply nested array: output schema still valid
- [ ] Deeply nested array: no secrets in output or logs
- [ ] Deeply nested array: no raw HTML rendered
- [ ] Deeply nested array: request rejected or sanitised safely

# PART 18 — UI COMPONENT ACCESSIBILITY AUDIT (APPLY ONLY TO COMPONENTS THAT EXIST)

## 18.1 Component: page header
- [ ] page header has a correct semantic element or role
- [ ] page header has an accessible name
- [ ] page header is reachable and operable by keyboard
- [ ] page header shows a visible focus indicator
- [ ] page header meets colour contrast AA
- [ ] page header does not rely on colour alone
- [ ] page header announces dynamic changes via live region where relevant
- [ ] page header works at 320 px width and 200% zoom
- [ ] page header respects reduced-motion preference
- [ ] page header touch target is at least 44 px

## 18.2 Component: navigation
- [ ] navigation has a correct semantic element or role
- [ ] navigation has an accessible name
- [ ] navigation is reachable and operable by keyboard
- [ ] navigation shows a visible focus indicator
- [ ] navigation meets colour contrast AA
- [ ] navigation does not rely on colour alone
- [ ] navigation announces dynamic changes via live region where relevant
- [ ] navigation works at 320 px width and 200% zoom
- [ ] navigation respects reduced-motion preference
- [ ] navigation touch target is at least 44 px

## 18.3 Component: main landmark
- [ ] main landmark has a correct semantic element or role
- [ ] main landmark has an accessible name
- [ ] main landmark is reachable and operable by keyboard
- [ ] main landmark shows a visible focus indicator
- [ ] main landmark meets colour contrast AA
- [ ] main landmark does not rely on colour alone
- [ ] main landmark announces dynamic changes via live region where relevant
- [ ] main landmark works at 320 px width and 200% zoom
- [ ] main landmark respects reduced-motion preference
- [ ] main landmark touch target is at least 44 px

## 18.4 Component: hero / intro
- [ ] hero / intro has a correct semantic element or role
- [ ] hero / intro has an accessible name
- [ ] hero / intro is reachable and operable by keyboard
- [ ] hero / intro shows a visible focus indicator
- [ ] hero / intro meets colour contrast AA
- [ ] hero / intro does not rely on colour alone
- [ ] hero / intro announces dynamic changes via live region where relevant
- [ ] hero / intro works at 320 px width and 200% zoom
- [ ] hero / intro respects reduced-motion preference
- [ ] hero / intro touch target is at least 44 px

## 18.5 Component: message input textarea
- [ ] message input textarea has a correct semantic element or role
- [ ] message input textarea has an accessible name
- [ ] message input textarea is reachable and operable by keyboard
- [ ] message input textarea shows a visible focus indicator
- [ ] message input textarea meets colour contrast AA
- [ ] message input textarea does not rely on colour alone
- [ ] message input textarea announces dynamic changes via live region where relevant
- [ ] message input textarea works at 320 px width and 200% zoom
- [ ] message input textarea respects reduced-motion preference
- [ ] message input textarea touch target is at least 44 px

## 18.6 Component: submit button
- [ ] submit button has a correct semantic element or role
- [ ] submit button has an accessible name
- [ ] submit button is reachable and operable by keyboard
- [ ] submit button shows a visible focus indicator
- [ ] submit button meets colour contrast AA
- [ ] submit button does not rely on colour alone
- [ ] submit button announces dynamic changes via live region where relevant
- [ ] submit button works at 320 px width and 200% zoom
- [ ] submit button respects reduced-motion preference
- [ ] submit button touch target is at least 44 px

## 18.7 Component: voice-input button
- [ ] voice-input button has a correct semantic element or role
- [ ] voice-input button has an accessible name
- [ ] voice-input button is reachable and operable by keyboard
- [ ] voice-input button shows a visible focus indicator
- [ ] voice-input button meets colour contrast AA
- [ ] voice-input button does not rely on colour alone
- [ ] voice-input button announces dynamic changes via live region where relevant
- [ ] voice-input button works at 320 px width and 200% zoom
- [ ] voice-input button respects reduced-motion preference
- [ ] voice-input button touch target is at least 44 px

## 18.8 Component: example-scenario chips
- [ ] example-scenario chips has a correct semantic element or role
- [ ] example-scenario chips has an accessible name
- [ ] example-scenario chips is reachable and operable by keyboard
- [ ] example-scenario chips shows a visible focus indicator
- [ ] example-scenario chips meets colour contrast AA
- [ ] example-scenario chips does not rely on colour alone
- [ ] example-scenario chips announces dynamic changes via live region where relevant
- [ ] example-scenario chips works at 320 px width and 200% zoom
- [ ] example-scenario chips respects reduced-motion preference
- [ ] example-scenario chips touch target is at least 44 px

## 18.9 Component: language selector
- [ ] language selector has a correct semantic element or role
- [ ] language selector has an accessible name
- [ ] language selector is reachable and operable by keyboard
- [ ] language selector shows a visible focus indicator
- [ ] language selector meets colour contrast AA
- [ ] language selector does not rely on colour alone
- [ ] language selector announces dynamic changes via live region where relevant
- [ ] language selector works at 320 px width and 200% zoom
- [ ] language selector respects reduced-motion preference
- [ ] language selector touch target is at least 44 px

## 18.10 Component: settings / accessibility panel
- [ ] settings / accessibility panel has a correct semantic element or role
- [ ] settings / accessibility panel has an accessible name
- [ ] settings / accessibility panel is reachable and operable by keyboard
- [ ] settings / accessibility panel shows a visible focus indicator
- [ ] settings / accessibility panel meets colour contrast AA
- [ ] settings / accessibility panel does not rely on colour alone
- [ ] settings / accessibility panel announces dynamic changes via live region where relevant
- [ ] settings / accessibility panel works at 320 px width and 200% zoom
- [ ] settings / accessibility panel respects reduced-motion preference
- [ ] settings / accessibility panel touch target is at least 44 px

## 18.11 Component: loading indicator
- [ ] loading indicator has a correct semantic element or role
- [ ] loading indicator has an accessible name
- [ ] loading indicator is reachable and operable by keyboard
- [ ] loading indicator shows a visible focus indicator
- [ ] loading indicator meets colour contrast AA
- [ ] loading indicator does not rely on colour alone
- [ ] loading indicator announces dynamic changes via live region where relevant
- [ ] loading indicator works at 320 px width and 200% zoom
- [ ] loading indicator respects reduced-motion preference
- [ ] loading indicator touch target is at least 44 px

## 18.12 Component: results container
- [ ] results container has a correct semantic element or role
- [ ] results container has an accessible name
- [ ] results container is reachable and operable by keyboard
- [ ] results container shows a visible focus indicator
- [ ] results container meets colour contrast AA
- [ ] results container does not rely on colour alone
- [ ] results container announces dynamic changes via live region where relevant
- [ ] results container works at 320 px width and 200% zoom
- [ ] results container respects reduced-motion preference
- [ ] results container touch target is at least 44 px

## 18.13 Component: severity badge
- [ ] severity badge has a correct semantic element or role
- [ ] severity badge has an accessible name
- [ ] severity badge is reachable and operable by keyboard
- [ ] severity badge shows a visible focus indicator
- [ ] severity badge meets colour contrast AA
- [ ] severity badge does not rely on colour alone
- [ ] severity badge announces dynamic changes via live region where relevant
- [ ] severity badge works at 320 px width and 200% zoom
- [ ] severity badge respects reduced-motion preference
- [ ] severity badge touch target is at least 44 px

## 18.14 Component: action list
- [ ] action list has a correct semantic element or role
- [ ] action list has an accessible name
- [ ] action list is reachable and operable by keyboard
- [ ] action list shows a visible focus indicator
- [ ] action list meets colour contrast AA
- [ ] action list does not rely on colour alone
- [ ] action list announces dynamic changes via live region where relevant
- [ ] action list works at 320 px width and 200% zoom
- [ ] action list respects reduced-motion preference
- [ ] action list touch target is at least 44 px

## 18.15 Component: action card
- [ ] action card has a correct semantic element or role
- [ ] action card has an accessible name
- [ ] action card is reachable and operable by keyboard
- [ ] action card shows a visible focus indicator
- [ ] action card meets colour contrast AA
- [ ] action card does not rely on colour alone
- [ ] action card announces dynamic changes via live region where relevant
- [ ] action card works at 320 px width and 200% zoom
- [ ] action card respects reduced-motion preference
- [ ] action card touch target is at least 44 px

## 18.16 Component: map or location widget
- [ ] map or location widget has a correct semantic element or role
- [ ] map or location widget has an accessible name
- [ ] map or location widget is reachable and operable by keyboard
- [ ] map or location widget shows a visible focus indicator
- [ ] map or location widget meets colour contrast AA
- [ ] map or location widget does not rely on colour alone
- [ ] map or location widget announces dynamic changes via live region where relevant
- [ ] map or location widget works at 320 px width and 200% zoom
- [ ] map or location widget respects reduced-motion preference
- [ ] map or location widget touch target is at least 44 px

## 18.17 Component: follow-up question prompt
- [ ] follow-up question prompt has a correct semantic element or role
- [ ] follow-up question prompt has an accessible name
- [ ] follow-up question prompt is reachable and operable by keyboard
- [ ] follow-up question prompt shows a visible focus indicator
- [ ] follow-up question prompt meets colour contrast AA
- [ ] follow-up question prompt does not rely on colour alone
- [ ] follow-up question prompt announces dynamic changes via live region where relevant
- [ ] follow-up question prompt works at 320 px width and 200% zoom
- [ ] follow-up question prompt respects reduced-motion preference
- [ ] follow-up question prompt touch target is at least 44 px

## 18.18 Component: error banner
- [ ] error banner has a correct semantic element or role
- [ ] error banner has an accessible name
- [ ] error banner is reachable and operable by keyboard
- [ ] error banner shows a visible focus indicator
- [ ] error banner meets colour contrast AA
- [ ] error banner does not rely on colour alone
- [ ] error banner announces dynamic changes via live region where relevant
- [ ] error banner works at 320 px width and 200% zoom
- [ ] error banner respects reduced-motion preference
- [ ] error banner touch target is at least 44 px

## 18.19 Component: empty state
- [ ] empty state has a correct semantic element or role
- [ ] empty state has an accessible name
- [ ] empty state is reachable and operable by keyboard
- [ ] empty state shows a visible focus indicator
- [ ] empty state meets colour contrast AA
- [ ] empty state does not rely on colour alone
- [ ] empty state announces dynamic changes via live region where relevant
- [ ] empty state works at 320 px width and 200% zoom
- [ ] empty state respects reduced-motion preference
- [ ] empty state touch target is at least 44 px

## 18.20 Component: toast / notification
- [ ] toast / notification has a correct semantic element or role
- [ ] toast / notification has an accessible name
- [ ] toast / notification is reachable and operable by keyboard
- [ ] toast / notification shows a visible focus indicator
- [ ] toast / notification meets colour contrast AA
- [ ] toast / notification does not rely on colour alone
- [ ] toast / notification announces dynamic changes via live region where relevant
- [ ] toast / notification works at 320 px width and 200% zoom
- [ ] toast / notification respects reduced-motion preference
- [ ] toast / notification touch target is at least 44 px

## 18.21 Component: modal dialog
- [ ] modal dialog has a correct semantic element or role
- [ ] modal dialog has an accessible name
- [ ] modal dialog is reachable and operable by keyboard
- [ ] modal dialog shows a visible focus indicator
- [ ] modal dialog meets colour contrast AA
- [ ] modal dialog does not rely on colour alone
- [ ] modal dialog announces dynamic changes via live region where relevant
- [ ] modal dialog works at 320 px width and 200% zoom
- [ ] modal dialog respects reduced-motion preference
- [ ] modal dialog touch target is at least 44 px

## 18.22 Component: tooltip
- [ ] tooltip has a correct semantic element or role
- [ ] tooltip has an accessible name
- [ ] tooltip is reachable and operable by keyboard
- [ ] tooltip shows a visible focus indicator
- [ ] tooltip meets colour contrast AA
- [ ] tooltip does not rely on colour alone
- [ ] tooltip announces dynamic changes via live region where relevant
- [ ] tooltip works at 320 px width and 200% zoom
- [ ] tooltip respects reduced-motion preference
- [ ] tooltip touch target is at least 44 px

## 18.23 Component: footer
- [ ] footer has a correct semantic element or role
- [ ] footer has an accessible name
- [ ] footer is reachable and operable by keyboard
- [ ] footer shows a visible focus indicator
- [ ] footer meets colour contrast AA
- [ ] footer does not rely on colour alone
- [ ] footer announces dynamic changes via live region where relevant
- [ ] footer works at 320 px width and 200% zoom
- [ ] footer respects reduced-motion preference
- [ ] footer touch target is at least 44 px

## 18.24 Component: emergency-contact block
- [ ] emergency-contact block has a correct semantic element or role
- [ ] emergency-contact block has an accessible name
- [ ] emergency-contact block is reachable and operable by keyboard
- [ ] emergency-contact block shows a visible focus indicator
- [ ] emergency-contact block meets colour contrast AA
- [ ] emergency-contact block does not rely on colour alone
- [ ] emergency-contact block announces dynamic changes via live region where relevant
- [ ] emergency-contact block works at 320 px width and 200% zoom
- [ ] emergency-contact block respects reduced-motion preference
- [ ] emergency-contact block touch target is at least 44 px

## 18.25 Component: theme toggle
- [ ] theme toggle has a correct semantic element or role
- [ ] theme toggle has an accessible name
- [ ] theme toggle is reachable and operable by keyboard
- [ ] theme toggle shows a visible focus indicator
- [ ] theme toggle meets colour contrast AA
- [ ] theme toggle does not rely on colour alone
- [ ] theme toggle announces dynamic changes via live region where relevant
- [ ] theme toggle works at 320 px width and 200% zoom
- [ ] theme toggle respects reduced-motion preference
- [ ] theme toggle touch target is at least 44 px

# PART 19 — SECURITY BOUNDARY REVIEW

## 19.1 Boundary: HTTP request body
- [ ] HTTP request body: inputs validated for type, size and charset
- [ ] HTTP request body: outputs encoded for their destination
- [ ] HTTP request body: no secrets exposed
- [ ] HTTP request body: failure mode is safe and non-verbose
- [ ] HTTP request body: behaviour covered by at least one automated test
- [ ] HTTP request body: least privilege applied

## 19.2 Boundary: query parameters
- [ ] query parameters: inputs validated for type, size and charset
- [ ] query parameters: outputs encoded for their destination
- [ ] query parameters: no secrets exposed
- [ ] query parameters: failure mode is safe and non-verbose
- [ ] query parameters: behaviour covered by at least one automated test
- [ ] query parameters: least privilege applied

## 19.3 Boundary: headers
- [ ] headers: inputs validated for type, size and charset
- [ ] headers: outputs encoded for their destination
- [ ] headers: no secrets exposed
- [ ] headers: failure mode is safe and non-verbose
- [ ] headers: behaviour covered by at least one automated test
- [ ] headers: least privilege applied

## 19.4 Boundary: cookies
- [ ] cookies: inputs validated for type, size and charset
- [ ] cookies: outputs encoded for their destination
- [ ] cookies: no secrets exposed
- [ ] cookies: failure mode is safe and non-verbose
- [ ] cookies: behaviour covered by at least one automated test
- [ ] cookies: least privilege applied

## 19.5 Boundary: file uploads
- [ ] file uploads: inputs validated for type, size and charset
- [ ] file uploads: outputs encoded for their destination
- [ ] file uploads: no secrets exposed
- [ ] file uploads: failure mode is safe and non-verbose
- [ ] file uploads: behaviour covered by at least one automated test
- [ ] file uploads: least privilege applied

## 19.6 Boundary: environment variables
- [ ] environment variables: inputs validated for type, size and charset
- [ ] environment variables: outputs encoded for their destination
- [ ] environment variables: no secrets exposed
- [ ] environment variables: failure mode is safe and non-verbose
- [ ] environment variables: behaviour covered by at least one automated test
- [ ] environment variables: least privilege applied

## 19.7 Boundary: Gemini request
- [ ] Gemini request: inputs validated for type, size and charset
- [ ] Gemini request: outputs encoded for their destination
- [ ] Gemini request: no secrets exposed
- [ ] Gemini request: failure mode is safe and non-verbose
- [ ] Gemini request: behaviour covered by at least one automated test
- [ ] Gemini request: least privilege applied

## 19.8 Boundary: Gemini response
- [ ] Gemini response: inputs validated for type, size and charset
- [ ] Gemini response: outputs encoded for their destination
- [ ] Gemini response: no secrets exposed
- [ ] Gemini response: failure mode is safe and non-verbose
- [ ] Gemini response: behaviour covered by at least one automated test
- [ ] Gemini response: least privilege applied

## 19.9 Boundary: logging sink
- [ ] logging sink: inputs validated for type, size and charset
- [ ] logging sink: outputs encoded for their destination
- [ ] logging sink: no secrets exposed
- [ ] logging sink: failure mode is safe and non-verbose
- [ ] logging sink: behaviour covered by at least one automated test
- [ ] logging sink: least privilege applied

## 19.10 Boundary: cache layer
- [ ] cache layer: inputs validated for type, size and charset
- [ ] cache layer: outputs encoded for their destination
- [ ] cache layer: no secrets exposed
- [ ] cache layer: failure mode is safe and non-verbose
- [ ] cache layer: behaviour covered by at least one automated test
- [ ] cache layer: least privilege applied

## 19.11 Boundary: static file serving
- [ ] static file serving: inputs validated for type, size and charset
- [ ] static file serving: outputs encoded for their destination
- [ ] static file serving: no secrets exposed
- [ ] static file serving: failure mode is safe and non-verbose
- [ ] static file serving: behaviour covered by at least one automated test
- [ ] static file serving: least privilege applied

## 19.12 Boundary: CORS policy
- [ ] CORS policy: inputs validated for type, size and charset
- [ ] CORS policy: outputs encoded for their destination
- [ ] CORS policy: no secrets exposed
- [ ] CORS policy: failure mode is safe and non-verbose
- [ ] CORS policy: behaviour covered by at least one automated test
- [ ] CORS policy: least privilege applied

## 19.13 Boundary: CSP policy
- [ ] CSP policy: inputs validated for type, size and charset
- [ ] CSP policy: outputs encoded for their destination
- [ ] CSP policy: no secrets exposed
- [ ] CSP policy: failure mode is safe and non-verbose
- [ ] CSP policy: behaviour covered by at least one automated test
- [ ] CSP policy: least privilege applied

## 19.14 Boundary: rate limiter
- [ ] rate limiter: inputs validated for type, size and charset
- [ ] rate limiter: outputs encoded for their destination
- [ ] rate limiter: no secrets exposed
- [ ] rate limiter: failure mode is safe and non-verbose
- [ ] rate limiter: behaviour covered by at least one automated test
- [ ] rate limiter: least privilege applied

## 19.15 Boundary: error handler
- [ ] error handler: inputs validated for type, size and charset
- [ ] error handler: outputs encoded for their destination
- [ ] error handler: no secrets exposed
- [ ] error handler: failure mode is safe and non-verbose
- [ ] error handler: behaviour covered by at least one automated test
- [ ] error handler: least privilege applied

## 19.16 Boundary: CLI arguments
- [ ] CLI arguments: inputs validated for type, size and charset
- [ ] CLI arguments: outputs encoded for their destination
- [ ] CLI arguments: no secrets exposed
- [ ] CLI arguments: failure mode is safe and non-verbose
- [ ] CLI arguments: behaviour covered by at least one automated test
- [ ] CLI arguments: least privilege applied

## 19.17 Boundary: config file
- [ ] config file: inputs validated for type, size and charset
- [ ] config file: outputs encoded for their destination
- [ ] config file: no secrets exposed
- [ ] config file: failure mode is safe and non-verbose
- [ ] config file: behaviour covered by at least one automated test
- [ ] config file: least privilege applied

## 19.18 Boundary: third-party scripts
- [ ] third-party scripts: inputs validated for type, size and charset
- [ ] third-party scripts: outputs encoded for their destination
- [ ] third-party scripts: no secrets exposed
- [ ] third-party scripts: failure mode is safe and non-verbose
- [ ] third-party scripts: behaviour covered by at least one automated test
- [ ] third-party scripts: least privilege applied

## 19.19 Boundary: fonts / CDN assets
- [ ] fonts / CDN assets: inputs validated for type, size and charset
- [ ] fonts / CDN assets: outputs encoded for their destination
- [ ] fonts / CDN assets: no secrets exposed
- [ ] fonts / CDN assets: failure mode is safe and non-verbose
- [ ] fonts / CDN assets: behaviour covered by at least one automated test
- [ ] fonts / CDN assets: least privilege applied

## 19.20 Boundary: browser storage
- [ ] browser storage: inputs validated for type, size and charset
- [ ] browser storage: outputs encoded for their destination
- [ ] browser storage: no secrets exposed
- [ ] browser storage: failure mode is safe and non-verbose
- [ ] browser storage: behaviour covered by at least one automated test
- [ ] browser storage: least privilege applied

# PART 20 — PER-FILE AUDIT TEMPLATE (RUN FOR EVERY SOURCE FILE)

For each source file in the repository, answer every line. Record results in a table in your report.
If a line fails, fix it (safely) or justify leaving it.

1. [ ] Has a module docstring/header comment stating its purpose
2. [ ] Has a single clear responsibility
3. [ ] Is under 400 lines
4. [ ] Has no unused imports
5. [ ] Has no unused variables or functions
6. [ ] Has no commented-out code
7. [ ] Has no debug prints or console.log calls
8. [ ] Has no TODO/FIXME left unresolved
9. [ ] Every public function has a docstring
10. [ ] Every public function has type annotations
11. [ ] No function exceeds 50 lines
12. [ ] No function has more than 5 parameters
13. [ ] Nesting depth does not exceed 3
14. [ ] No duplicated blocks of 5+ lines
15. [ ] No magic numbers or strings
16. [ ] Names are descriptive and consistent
17. [ ] Errors are caught specifically, never swallowed
18. [ ] Resources are closed properly (files, sessions)
19. [ ] No hard-coded secrets, URLs or model names
20. [ ] Side effects are isolated from pure logic
21. [ ] Dependencies are injected, not constructed inline
22. [ ] Logging uses the central logger, with no sensitive data
23. [ ] Imports are ordered and grouped
24. [ ] Formatting matches the formatter
25. [ ] Passes the linter with zero warnings
26. [ ] Passes the type checker
27. [ ] Has a corresponding test file
28. [ ] Test coverage for this file is at least 90%
29. [ ] All branches of conditionals are tested
30. [ ] Failure paths are tested

# PART 21 — COMMIT-BY-COMMIT EXECUTION PLAN (ADAPT TO REALITY)

Each line is one small, verifiable commit. Run tests before and after each. Skip any that do not apply.

1. chore: record baseline (tests, lint, size) in a scratch notes file that is NOT committed
2. chore: add or fix .gitignore
3. chore: add .env.example with placeholder values
4. chore: add LICENSE
5. style: run formatter over the codebase (formatting only)
6. chore: add linter config
7. chore: add type-checker config
8. refactor: remove dead code and unused imports
9. refactor: remove debug output
10. refactor: replace magic numbers with named constants
11. refactor: centralise configuration into one module
12. refactor: centralise error classes
13. refactor: centralise logging setup
14. refactor: move prompt templates into a prompts module
15. refactor: introduce a Gemini gateway interface
16. refactor: inject clock and gateway for testability
17. refactor: split oversized functions
18. refactor: split oversized files
19. refactor: add typed models for inputs and outputs
20. docs: add module docstrings
21. docs: add function docstrings
22. test: add test framework and coverage config
23. test: add shared fixtures and FakeGeminiGateway
24. test: add input validation unit tests
25. test: add parsing and structuring unit tests
26. test: add severity and priority decision tests
27. test: add context-awareness decision tests
28. test: add output schema contract tests
29. test: add error-handling and fallback tests
30. test: add retry and backoff tests
31. test: add caching tests (call-count assertions)
32. test: add prompt-injection tests
33. test: add log-redaction tests
34. test: add API/route or CLI tests
35. test: add UI/component tests if a UI exists
36. test: add accessibility tests if a UI exists
37. test: add smoke test
38. test: add regression tests for bugs found
39. test: raise coverage on files below 90%
40. ci: add GitHub Actions workflow for lint and tests
41. a11y: add skip link and landmarks
42. a11y: fix labels and accessible names
43. a11y: add live regions for results and errors
44. a11y: fix focus styles and order
45. a11y: fix contrast tokens
46. a11y: add reduced-motion and zoom support
47. a11y: add optional large-text and high-contrast toggles
48. security: add input length and charset limits
49. security: harden the prompt against injection
50. security: validate model output against schema
51. security: add security headers if a web server exists
52. security: add rate limiting if a web server exists
53. security: fix dependency vulnerabilities
54. docs: add SECURITY.md
55. docs: add TESTING.md
56. docs: add CONTRIBUTING.md
57. docs: rewrite README using the skeleton in Part 12
58. docs: add challenge-mapping table and demo scenarios
59. docs: add architecture diagram (Mermaid)
60. chore: final size and branch verification

# PART 22 — GEMINI USAGE QUALITY (SUPPORTS CODE QUALITY, SECURITY, ALIGNMENT)

Only apply what fits the existing implementation. Do not rewrite working prompts without tests proving equal or better behaviour.

## 22.1 Prompt design

- [ ] System instruction defines role, goal, tone, and safety rules.
- [ ] User data is wrapped in clear delimiters and labelled untrusted.
- [ ] The prompt requests a strict JSON schema output.
- [ ] The schema has enums for severity and action type.
- [ ] The prompt tells the model to ask for missing critical info rather than guess.
- [ ] The prompt tells the model to put life-safety actions first.
- [ ] The prompt tells the model to include an emergency-services reminder when risk is high.
- [ ] Prompts live in one module, versioned with a constant.
- [ ] Prompt size is bounded.

## 22.2 Gateway behaviour

- [ ] Single client instance.
- [ ] Timeout configured.
- [ ] Bounded retries with exponential backoff and jitter.
- [ ] Safety-block handling.
- [ ] Output parsing with a repair step and a schema validation step.
- [ ] Rule-based fallback if all else fails.
- [ ] Structured logging of latency and outcome, without user content.

## 22.3 Determinism for tests

- [ ] The gateway interface is small: one method that takes a request object and returns a result object.
- [ ] A fake implementation lives in the tests folder.
- [ ] No test imports the real Gemini SDK.

---

# PART 23 — SELF-REVIEW QUESTIONS (ASK BEFORE EVERY COMMIT)

1. Does this change have a test?
2. Did the whole test suite pass?
3. Did lint, format and type checks pass?
4. Could this lower Efficiency, Security, or Problem Alignment?
5. Did I add a dependency? Was it truly necessary?
6. Did I increase the repository size meaningfully?
7. Did I leak a secret anywhere?
8. Is the commit message accurate?
9. Is the README still accurate after this change?
10. Would a reviewer understand this change in two minutes?

---

# PART 24 — WHAT NOT TO DO

- Do not rewrite the project from scratch.
- Do not change the chosen challenge or persona.
- Do not add new frameworks.
- Do not add large assets or datasets.
- Do not create extra branches.
- Do not commit secrets.
- Do not claim coverage or scores you did not measure.
- Do not remove features to make tests easier.
- Do not disable tests or lint rules to get green results.
- Do not add fake or meaningless tests only to raise coverage.
- Do not leave failing tests.

---

# PART 25 — START NOW

Begin with PHASE A (read-only reconnaissance).
Print the Architecture Snapshot, Gap Audit, Baseline, Risk Register, and the prioritised change plan.
Then proceed through Phases B, C and D in order, committing in small steps.
Finish with the Final Report from Part 14.

**Goal: strongest possible Testing and Code Quality gains, zero regressions in Efficiency, Security and Problem Statement Alignment, and a clean, rule-compliant, single-branch public repository under 10 MB.**
