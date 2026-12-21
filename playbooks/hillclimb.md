# Playbook: Hillclimb

Iterative improvement of **one measurable metric** (bundle size, frame time, LCP, accuracy, visual delta).

1. Freeze the workload, one metric, better direction, pass/fail exit predicate (never a duration like "run for 4h"), and escape hatch ("if stuck, stop & write up why").
2. Run baseline + green regression gate before editing. Vet the number with `benchmark-checklist` (limiter, tuned parity, physical limit, error count, ≥5 alternating runs, end-to-end share, work actually inside timer).
3. Log every attempt in a gitignored `decisions.tsv` (`ts, phase, decision, why, evidence, result`) — start with a `phase: start` row and read it before each loop. Track real UX metrics alongside speed/volume so regressions show up immediately.
4. Loop: one hypothesis → one scoped edit → re-measure + gate → keep only if win clears noise (else revert cleanly, including belt-and-suspenders tweaks that only "might help"). One commit per kept win (`git add <paths>`, never `-A`). Never relax the exit predicate.
5. On a stall, pivot category or inspect source directly. End with a short `Attention` section listing anything the user must verify directly (audit evidence paths resolve; supersede rows, never delete).

**Reply:** metric & target, baseline → final (% delta), kept/reverted counts, accepted commits, `decisions.tsv` path, next best idea.
