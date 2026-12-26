# Playbook: Crew

Several helpers at once, in one or more projects. **Trial:** drawn from one day of measurements on one 16 GB machine; not yet tested as a playbook.

1. Use a helper only for independent work. Take the `helpers` and `sessions` counts from `~/.claude/rules/dstack-models.md` (without it: 1 helper, 2 sessions). About 6 helpers per machine is the ceiling, then adjust to what you measure (20+ jammed that machine, 2–7 ran freely; between is unmeasured).
2. Before splitting, find the file every branch would edit (often one big test file) and split it first. Give each parallel helper its own worktree, branch, and debug port. Never share a port or file between live helpers. Name the merge order now, widest change last.
3. State provider, model, and effort in every brief; never let a helper inherit them. Split roles by tier (`plan` / `hard` / `checker` on flagship reasoning models, `builder` / `work` on fast worker models, `finder` on lightweight lookup models — configured in `~/.claude/rules/dstack-models.md` and `~/.config/dstack/personal.md`). With multiple providers configured, keep logic/core code and UI/design in separate per-project sessions that sync regularly on workflow, ideas, designs, and logic (pushing a commit hash before handing off; never sharing a live worktree; escalating to main office if stuck after two disagreements), and split parallel UI, lookup, or review tasks across fast helpers. Never maximum effort.
4. Queue heavy builds, tests, and browsers through a lock or queue on low-RAM machines so only a few run at once; give jobs under 30 s a lane of their own.
5. A built-in helper never waits over 4 minutes on one command: its prompt cache expired after 5 where measured, and then the whole conversation is paid for again. Give long tests to the lead or a separate session. They still all run.
6. When it gets slow or the usage limit climbs fast, measure before tuning: helper count, swap, queue, plan percentage. Cut helpers first.

**Reply:** helpers and models used, merged / open branches, failed checks and work done twice, plan percentage at start and end.
