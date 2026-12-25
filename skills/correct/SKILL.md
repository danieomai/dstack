---
name: correct
description: Finds mistakes agents keep repeating in a repo and makes each one impossible, with a check that is proven to catch a real past mistake.
disable-model-invocation: true
---
# Correct

The person keeps correcting agents for the same mistakes here. Change the repo so the next agent can't make them. Assume that agent sees only the files it opened and copies the nearest example.

1. Read recent commits, reverts, review comments, `CLAUDE.md`, and comments that explain workarounds. Group the mistakes into classes. A class counts once it has happened twice.
2. Fix the most frequent classes first, one commit each, at the highest level that works:
   1. **Structure:** one owner per piece of state, one way to do each task, old ways deleted.
   2. **Types or a lint/check** whose message names what to use instead. If the bad pattern is already common, fail only when a change adds more.
   3. **A behavior test.** Fix or delete tests that pass while the behavior is broken.
   4. **A written rule,** only for judgment calls. Nothing fails when an agent skips it.
3. Prove each new check fails on a real past mistake, then passes on the fixed code. The same command runs locally and in CI.
4. Keep the `Rule | Enforced by` table in the repo's `CLAUDE.md`. A rule that broke again with `none` beside it moves up a level now. Drop a rule once its mistake can't happen.

**Reply:** each class with its evidence, the level chosen, why a higher one didn't work, and the proof.
