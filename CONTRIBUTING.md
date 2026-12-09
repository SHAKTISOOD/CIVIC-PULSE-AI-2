# Contributing to CivicPulse AI

Thank you for helping improve **CivicPulse AI**! Please follow these guidelines to keep the codebase clean, secure, accessible, and fast.

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Quality Gates (Required Before Opening a PR)

Every pull request must pass all four checks with zero errors:

```bash
npm run lint           # TypeScript strict check (tsc --noEmit)
npm test               # Full unit, integration, boundary & adversarial suite
npm run test:coverage  # Verify coverage does not regress
npm run build          # Production Vite build succeeds cleanly
```

## Coding & Architecture Standards

- **Keep secrets out of code**: Use environment variables only; never commit `.env` files or real credentials.
- **Keep prompts separated**: Add or update Gemini instructions and response schemas in `server/prompts.ts` and bump `PROMPT_VERSION` when changing output contracts.
- **Test offline**: Always write unit/integration tests using `FakeGeminiGateway` (`tests/helpers/fakeGeminiGateway.ts`) — never depend on live external APIs in tests.
- **Preserve WCAG 2.1 AA**: Maintain semantic landmarks, keyboard navigation, `:focus-visible` outlines, live regions, and `prefers-reduced-motion` support.
- **Protect Efficiency**: Do not add heavy runtime dependencies without clear justification; keep repository size well under 10 MB.

## Commit Message Style

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(triage): ...`
- `fix(security): ...`
- `test(api): ...`
- `a11y(dashboard): ...`
- `docs(readme): ...`
- `chore(ci): ...`
