# Delegation

How to run the agents inside `CLAUDE.md` § Self-verifying loop. An explicit instruction from the user wins.

Route by each agent's `description`. Work in both domains goes to both `frontend` and `platform`: in
parallel when independent, in sequence when one needs the other's output. Do a point fix yourself (one
value, a typo, a rename, commenting out an entry).

## Briefing

An agent sees `CLAUDE.md` and the rules, not this conversation, and it cannot ask the user. Write the
brief to a scratchpad file and pass its path, so the builder and the verifier work from the same text:

- the goal, the acceptance criteria verbatim, the files involved, what is out of scope;
- every decision already settled with the user: direction, copy, what stays untouched;
- the constraints that bite in this task, e.g. "the dev server is live — no `npm run build`";
- a limit on the builder's own checks: one pass over the criteria, no scroll-position sweeps. The verdict
  is the verifier's;
- what to return: files changed, each criterion → how it is met, what was not checked, the `Docs:` lines.

## Running

- A follow-up or correction goes to the same agent with `SendMessage`; a new one starts from zero.
- One writer per file: while an agent edits, queue your change to it. A change that lands during a
  verification: tell the verifier to reload and mark the affected checks `deferred`, then re-check them.
- A report is a claim: look at `git status` and the diff before relaying it. An interrupted agent may have
  landed nothing.
- The owner edits the same tree in parallel. Never revert or "fix" a change nobody delegated; mention it,
  and update a doc it made false.

## The shared browser

The chrome-devtools MCP drives one Chrome for the whole session: the selected page, emulation and cookies
persist from one caller to the next.

- It belongs to the `verifier`; the main conversation uses it only when no agent does. Builders measure in
  their own headless Chrome.
- Whoever sets an emulation clears it (`emulate` with no options) before handing over. A leftover viewport
  emulation silently locks `resize_page`.
