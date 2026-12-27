# Playbook: Long Run

For work that is large, runs while the person is away, or fits no other playbook. A small job doesn't need this.

1. **Earn it first.** Leave a run alone only if someone has seen this task done once and the run can check its own work. Otherwise do the first unit while they watch, or build the check first ([create-verification-skill](../skills/create-verification-skill/SKILL.md)).
2. **Frame:** the finish line as a check that passes or fails (never a duration), what needs the person's yes, what to do when stuck. Get those yeses before they leave.
3. **Plan units** that each end in a check and can land alone, riskiest unknown first. Capture the "before" state now. For several PRs, list the merge order and the files each may touch.
4. **Loop:** one small change → check on the real thing → commit if it helped, revert if it didn't → one row in a gitignored `decisions.tsv` (`ts, phase, decision, why, evidence, result`).
5. A command that runs longer than this chat may live starts with [`long-job`](../scripts/long-job): jobs started inside a chat can die with it. Say "running" only after it does, and ask `long-job status` again before each report.
6. A verdict is `verified`, `not verified` or `inconclusive`. Inconclusive is not a pass. If something passes too easily, suspect the check.
7. **Watch the plan's limit.** At about 80% of the five-hour window, stop at a safe point and write the [handoff](../skills/handoff/SKILL.md).
8. On a stall, change the approach. At a real dead end, stop and write up why. Never soften the finish line.

**Reply:** finish line and its state, what landed, what was reverted, the `decisions.tsv` path, and an `Attention` list of what the person should look at.
