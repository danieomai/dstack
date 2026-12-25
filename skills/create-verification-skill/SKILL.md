---
name: create-verification-skill
description: Writes a project's own verify skill, which starts the real app, uses it the way a person does, and saves proof. For projects where agents can't yet check their own work.
disable-model-invocation: true
---
# Create a verification skill

Write `.claude/skills/verify-<app>/SKILL.md` in the project, for an agent who has never seen the app.

## 1. Find out from the repo, not the person
- **Surface:** what does a user touch? Pick the main one, note the rest.
- **Run:** the repo's own start command, ports, settings, sample data.
- **Drive:** existing harnesses first (Playwright, CDP scripts, a debug port). Then browser/CDP for web and Electron, a PTY for terminal apps, plain HTTP for services.
- **Observe:** screenshots, transcripts, responses, logs, files written.
- **Isolate:** can a second copy run beside the person's own? If not, the skill must refuse to touch theirs.

If the app doesn't start as it is, fix or report that first.

## 2. Write these sections, with real commands and no placeholders
- **Launch:** exact command, how to tell it is usable (not just running), and how to stop it.
- **Doctor:** one read-only check: right build, our port, right data.
- **Drive:** real selectors and commands. Labels and data attributes, not coordinates.
- **Evidence:** the action and the state after it, plus side effects such as files written. Real user path, never internal setters. Say where proof is saved.
- **Never touch:** live data, live accounts, anything that sends, orders or pays.
- **Cleanup:** stop only what this run started. Never delete the proof.
- **Features:** the top 3 to 5, each with how to reach it, how to drive it, what end state proves it, and gotchas.

## 3. Prove it
Run it end to end once: launch, doctor, one feature, evidence, cleanup. Then confirm the proof is still there. Not run means it is a draft: say so.

When a later run finds the skill wrong, fix the skill in the same session. When the app is wrong, report it and leave the skill alone.
