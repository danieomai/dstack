# Playbook: Feature / Design Phase

Build clean, isolated, verifiable increments — one screen or phase at a time.

1. Trace affected files and existing helpers (reuse before inventing; subtract dead weight first).
2. Name the data shape / structure first. For multi-state UI, tabs, modals, or drawers, sketch a 5-line Mermaid `stateDiagram-v2` before editing.
3. Apply project guardrails before coding:
   - Design tokens/primitives first, desktop + `390×844` mobile layout from the start.
   - Isolate theme/variant styles so changes cannot bleed into base or sibling views.
4. Implement in small, verifiable units. If matching a live site, run [ref-parity.md](ref-parity.md) first.
5. Verify on the matching surface:
   - Logic: repo lint, typecheck, build, and tests.
   - UI: live browser/CDP screenshot + DOM/console check at desktop and `390×844` phone.
6. Stop once verified and leave the changes uncommitted. Commit, push, or bump the version only when asked, via [ship.md](ship.md).

**Reply:** what changed, key choice and why, proof artifact path, open questions.
