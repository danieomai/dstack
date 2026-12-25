# Playbook: Skill or Rule Change

A skill edit changes every later session, so it gets its own commit, never mixed into other work.

1. Name the failure it fixes, with the real case. One odd session is an anecdote: wait for the second. If a check, type or test could enforce it, do that instead ([correct](../skills/correct/SKILL.md)).
2. Write the least text that changes a decision. Say what to do. Point at files, don't repeat them. Delete what it replaces.
3. Validate: `name` and `description` present, every linked file exists. In this repo: `node tests/check.mjs`.
4. If it steers judgement, test it blind before keeping it:
   - Decide the task and the pass check first, and don't show the check to the runs.
   - Same everyday-sounding task, once with the change and once without, in separate folders with ordinary names. No "test" or "eval" in anything they see.
   - Read the transcripts to see that the skill was really opened. Then read both results yourself.
   - No clear difference means don't keep it.

**Reply:** the failure, the change, and the result with and without it, or "not tested".
