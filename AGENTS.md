# AGENTS.md — NOVA Market Intelligence Dashboard

Engineering guidance for this project, distilled from the team's ECC (Engineering Context & Cognition)
rule set. The full ECC skill/agent/command library is vendored under `ECC/` (installed via
`node ECC/scripts/install-apply.js --target claude-project --profile full`). Only the parts
relevant to this React + Vite app are active here; the rest is reference material.

## Project Snapshot
- React 19 + Vite 8 SPA, Tailwind CSS v4, framer-motion, recharts, lucide-react.
- Feature-modular layout: `src/api`, `src/lib`, `src/hooks`, `src/components`, `src/config`.
- Live free public APIs (CoinGecko for crypto; keyless feed for gold/fx/index), no backend.
- On-device technical indicators (RSI/MACD/SMA/volatility) + rule-based buy/hold/sell signals.

## Core Principles (from ECC)
1. **Immutability** — always return new objects; never mutate props/state in place.
2. **Plan before execute** — break non-trivial features into phases before coding.
3. **Test-driven** — write tests first (RED), implement (GREEN), refactor; target 80%+ coverage.
4. **Security-first** — no hardcoded secrets; validate all external input (API responses, user input); sanitize output; never leak secrets in errors.
5. **Small focused files** — many small modules over few large ones; functions <50 lines, files <800 lines.

## Development Workflow
0. **Research & reuse** — before net-new code, check existing `src/` patterns and npm for a
   battle-tested library. Prefer porting a proven approach.
1. **Plan** — for complex changes, outline the approach (this repo uses `.kilo/plans/`).
2. **TDD** — unit tests for `src/lib` (indicators, signals, formatters) and `src/api` clients.
3. **Review** — run `npm run lint` and `npm run build`; fix all errors before considering done.
4. **Commit** — conventional commits: `<type>: <description>` (feat, fix, refactor, docs, test, chore, perf, ci).

## Coding Style
- Render is a pure function of props/state. Derive during render; avoid derived `useState`.
- Use React 19 idioms: `useId()` for stable IDs (no `Math.random()` in render), effects for
  side effects only (no ref mutation during render).
- Hooks at top level; co-locate logic in `src/hooks`.
- Tailwind utility classes; neon dark theme tokens defined in `src/index.css` `@theme`.

## Security Checklist (before any commit)
- [ ] No secrets/keys hardcoded; use `import.meta.env` for optional config.
- [ ] API responses validated/typed before use; failed fetches degrade gracefully.
- [ ] No `dangerouslySetInnerHTML` / unsanitized HTML.
- [ ] Error messages do not leak sensitive data.

## Available Local Skills (`.kilo/skills/`, ported from ECC)
- `react-patterns`, `react-performance`, `react-testing` — React 18/19 component guidance.
- `vite-patterns` — Vite build/dev conventions.
- `frontend-patterns`, `frontend-a11y` references — UI composition & accessibility.
- `tdd-workflow` — write-tests-first process.
- `security-review` — vulnerability review checklist.

## Reference-Only ECC Assets (not auto-loaded here)
- `ECC/.claude/agents` (67 agents) and `ECC/.claude/commands` (97 commands) — Claude/Codex/Cursor
  harness definitions; not parsed by this environment.
- `ECC/skills` (278 skills) and `ECC/rules` — full upstream source; ported subset above is active.
