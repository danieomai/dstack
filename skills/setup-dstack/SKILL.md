---
name: setup-dstack
description: Chooses which Claude model and effort each dstack role uses, and how many helpers and sessions run at once, to fit the plan. Installs the builder, checker and finder helpers.
disable-model-invocation: true
---
# Set up dstack

`<dir>` is this file's folder. The script does the writing; you ask and explain.

1. Run `node <dir>/scripts/setup.mjs --show`. It prints the current choices, or the defaults of each plan if there are none.
2. Ask which plan they are on, with the current one named: `pro`, `max5` or `max20`. A shared or nearly used-up account counts as the plan below. Skip the question if they already said.
3. Show the roles as one table (role, what it does, model, effort) and ask: keep these, or change some? Offer only models your own `Agent` tool lists in this session.
4. Run `node <dir>/scripts/setup.mjs --plan <plan>`, adding `--set <role>=<model>:<effort>`, `--helpers <n>` or `--sessions <n>` for each change. The choices of an earlier run stay unless `--reset` is given. Add `--dry-run` first if a helper file already exists.
5. If it refuses a file it didn't make, show the person that file and ask. Don't overwrite it by hand.
6. Tell them it applies to new sessions, and that saying "set up dstack" again changes it.

Then look at the project they are in. If agents have no scripted way to drive the real app, offer [create-verification-skill](../create-verification-skill/SKILL.md) once.
