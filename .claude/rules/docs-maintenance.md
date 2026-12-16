---
paths:
  - 'src/**'
  - 'public/**'
  - 'scripts/**'
  - '.claude/**'
  - '.githooks/**'
  - '/*.{md,json,ts,mjs}'
  - '/.env.example'
---

# Documentation ownership

`CLAUDE.md` § Ground rules states the principle: the root documents are true at all times, and a fact lives
in exactly one of them. This file says which one.

| File | Owns | Never contains |
| --- | --- | --- |
| `README.md` | The newcomer's entry point: what the site is, stack, setup, env vars, scripts, file tree, deployment | The design system, beyond one line pointing at `DESIGN.md` |
| `CLAUDE.md` | How to work in the repo: ground rules, the loop, commands, architecture, code conventions, version pins with their reasons, constraints that break silently | Visual doctrine, audience and positioning |
| `DESIGN.md` | The whole visual system: colour, type, layout, breakpoints, elevation, motion, component specs, named rules | Product truth, tooling, code conventions |
| `PRODUCT.md` | Audience, positioning, capabilities, protected facts, open decisions | Anything a redesign would legitimately change |
| `.claude/rules/` | Conventions shared by every agent and the main conversation | One agent's workflow, anything the root documents own |
| `.claude/agents/` | How one agent works: tools, order, report format. `frontend`, `platform` and `verifier` are git-ignored, so nothing another clone needs; `impeccable-*` come from the skill and are never edited | Copies of any of the above |

Two exceptions:

- A constraint that silently breaks the build or the theme may be restated, short and without values, where
  a reader would otherwise miss it.
- Values live in code. Prose names the token and never quotes a hex or `oklch()` value, except in
  `DESIGN.md` § Colors and § Elevation & Depth, or as the measured reason for a decision.

## Which change updates what

| Change | Update |
| --- | --- |
| File added, removed or renamed under `src/` or `public/` | README § Project Structure; `CLAUDE.md` § Shape for a section component or a route |
| Dependency | README stack lists; `CLAUDE.md` only for a pin, with its reason |
| npm script | README § Scripts; `CLAUDE.md` § Commands |
| Env var | `.env.example`; README env block; `CLAUDE.md` § Environment variables |
| Design token | `globals.css`, then `npm run design:sync`, then its role in `DESIGN.md` prose |
| Look, motion, breakpoints | `DESIGN.md` only |
| What the site does or claims | `PRODUCT.md`; README § Features when a visitor sees it |
| Code convention | `CLAUDE.md` § Code conventions |
| Agent, rule, hook, skill | `CLAUDE.md` where it names it; README § Working on this repo with Claude Code |
| Domain or hosting | README header and Contact; `CLAUDE.md` § Purpose; `metadataBase` |

A change none of these files describes needs no update: do not pad them.

## How

- Read every fact out of the repo, not from memory. Delete a duplicate rather than syncing it, and fix a
  stale neighbour in the list you are editing.
- Generated content is never edited by hand: `DESIGN.md`'s frontmatter and `.impeccable/design.json` come
  from `npm run design:sync`.
- Keep each file's voice: README public-facing with emoji headers, `CLAUDE.md` terse, `DESIGN.md` decisive
  with named rules, `PRODUCT.md` confirmed facts and open decisions.

## Reporting

Every agent's report ends with `Docs: updated <file> § <section>`, one line per section, or
`Docs: no change needed` and why. A claim you believe is wrong but out of scope is named, not skipped.
