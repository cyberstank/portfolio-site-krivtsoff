---
paths:
  - 'src/**/*.{ts,tsx}'
  - 'scripts/**'
  - '*.config.{ts,mjs,js}'
---

# Code conventions: the detail

`CLAUDE.md` § Code conventions and § Styling hold the rules; this file adds only what they leave out.

## Modules

- Extract sizable static values — data arrays, lookup maps, long strings — from components. A short literal
  used once stays inline.
- Name a module for what it holds (`banner-content.ts`, `github.ts`), never a generic `constants.ts` or
  `helpers.ts`. `src/lib/utils.ts` is shadcn's `cn()` and nothing else.
- Keep it next to its consumer; move it to `src/lib/` once several features share it or it reads the
  environment.
- `src/constants/` holds site-wide content: values and their types, with no functions, `process.env` reads
  or state. A value may be built by a `src/lib/` helper (`githubRepoUrl('tetris-game')`).
- Export only what another file consumes.

## Code

- Explicit types on exported APIs.
- JSDoc: one sentence that opens with a verb ("Returns…"), `@returns` even for `void`. A second paragraph
  only when the behaviour would surprise a reader.
- Comment only a why the code cannot show — a hidden constraint, an invariant, a workaround — in one short
  line.
- React reports only the first hydration mismatch: fix it, reload, and repeat until the console is clean.
- A hook lints every file you edit and reports what it could not fix. Fix those; leave warnings alone.

## Libraries

Before using an API you have not seen working in this repo, read the installed version in `package.json`,
then that version's docs through context7. This is required, not a matter of confidence.
