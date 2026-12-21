---
name: no-prose
description: Audit agent-facing markdown (CLAUDE.md, DESIGN.md, SKILL.md, rules), replace enforceable claims with checks/lints/tests, and delete dead or restated prose to cut token cost. Use for /no-prose or trimming bloated rules/docs.
---

# No Prose

Cut token cost and drift in agent-facing markdown without losing real guardrails.

## Steps
1. **Inventory & classify** every file in scope (record byte size before edits). Classify each claim — not just whole files — into:
   - **Restates code/scripts/types** → delete.
   - **Mechanically enforceable** → convert into a `check.mjs` rule, test, or lint whose error names the exact fix, prove it fails on a real violation, then delete the prose. Never keep duplicate prose beside the check.
   - **Irreducible judgment call / operational guardrail** → keep concise (1 line). Never delete a data-safety, vault-safety, or trading-cost rule until real enforcing code exists and passes.
2. **Shrink always-on files** (`CLAUDE.md`, `claude.md`): keep only universal rules that run every turn; move task-specific guidance into on-demand skills under `~/.agents/skills/`.
3. **Optional blinded ablation** (when deciding whether a large doc/skill actually helps):
   - Pick 1–2 real tasks with an objective test/probe.
   - Pre-state the keep bar (e.g. "keep only if median beats minimal rules by ≥2 pts with no regressions").
   - Compare full rules vs minimal rules in fresh contexts, grading diffs/artifacts only. Drop anything that misses the bar.
4. **Report** bytes before → after per file, what moved into checks (with the check name), what was deleted, and what survived (and why it can't be enforced in code).
