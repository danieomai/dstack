# Playbook: Refactoring (Behavior-Preserving Cleanup)

Distinct from [feature.md](feature.md) and [bug-fix.md](bug-fix.md): **keep behavior identical while cutting complexity and reader load.**

1. **Pin behavior first:** add or identify a real characterization test / runtime equivalence check (types and lint alone are *not* a behavior pin). For UI, capture a locked baseline screenshot + DOM/style check.
2. **Subtract before adding:** delete dead code, unused branches, redundant validators, and stale excuse comments first.
3. **Design check:** sketch core types/data shapes so illegal states are unrepresentable. If the same workaround keeps showing up across unrelated call sites or requires `any`/forced casts, stop and redesign.
4. **Migrate in one wave:** move all callers and delete the old internal API together — no permanent compat shims.
5. **Prove equivalence on the real artifact:** re-run the pinned behavior tests and live surface check (zero unintended visual/DOM diff, base and sibling themes untouched).
6. **Reader-load gate:** if tracing "where does X come from / what changes it" didn't get noticeably easier, revert.

**Reply:** what was simplified/deleted, behavior pin used, before→after proof, reader-load/diff delta.
