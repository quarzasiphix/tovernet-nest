# Agent instructions — tovernet-nest

Read `AGENT_GUIDE.md` for the app (Next.js 14 static export, next-intl, routes, deploy).

## Design system (mandatory for any UI work)

Before designing, building, restyling or reviewing any page or component, read
`.claude/skills/tovernet-design/SKILL.md` and the references it lists. It is the single source of
Tovernet's design rules for every coding agent (Claude, Codex and others). Token values live in
`styles/tovernet-tokens.css`. Do not copy the rules elsewhere; link to them.

Before calling UI work done, complete
`.claude/skills/tovernet-design/checklists/implementation-review.md` and
`.claude/skills/tovernet-design/checklists/visual-qa.md` (renders via `scripts/visual-qa.mjs`).

## Redesign and commercial plans

Start at `docs/redesign/README.md` (index of the corporate redesign, positioning, IA, services,
sales and the central TODO). Never deploy, merge to `main`, change prices or contract terms, or
publish unverified product claims without the founder's approval.
