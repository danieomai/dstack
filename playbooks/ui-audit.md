# Playbook: UI/UX Audit

Covers design sweeps, cross-theme/device checks, and **annotated screenshot + numbered legend** reviews.

1. Read the project's design language / UI spec first (if present).
2. **Check the live surface** (never audit dead screenshots or source alone) via browser/CDP at desktop + `390×844` phone (read-only on production data).
3. **Sweep the highest-hit failure modes:**
   - Contrast (active buttons, nav text over hero/media, dark/light toggles).
   - Bleed/isolation (base theme unaffected, no legacy styles/fonts leaking in).
   - Geometry (flat vs squircle radius consistency, no square bg behind circular badges, no border-crushed zero-padding drawers/cards).
   - Controls (hit targets ≥ 44px, readable font sizes, mobile inputs ≥ 16px, zero `390px` horizontal overflow).
   - Motion/visual cleanliness (uniform blur — no fake sheen/gradient glare; spinning/ambient animations don't stall; tooltip arrows/edges clean).
4. **Deliverable format:**
   - When asked to "mark out what to change", produce an **annotated screenshot with numbered markers + matching legend**.
   - Otherwise, group findings P0/P1/P2 with exact selector/file, screenshot proof, and fix plan. Fix one screen/theme at a time — do not mass-rewrite everything in one go.
