# Playbook: Reference Parity (CDP)

Never eyeball or skim HTML for a website reference. Capture **real pixels + motion** before coding.

1. **Connect a Chromium browser on a CDP port** to the live reference URL.
2. **Capture full anatomy before writing CSS/JS:**
   - Hover states on nav, buttons, cards, and links (timing, easing, transforms, sibling dim, arrow slide-in).
   - Scroll transitions & timed frames (masked reveals, sticky bars, parallax, section transitions).
   - Exact typography, padding, edge rails, radii, and contrast in both light & dark schemes.
   - WebGL/canvas shaders captured **in steps** at native DPR (if present — never substitute a muddy approximation).
   - 2× zoomed crops of critical edges/seams.
3. **Anti-reskin rule:** build the page or theme's actual layout structure and motion grammar — do not paste a tint/flair onto a base template.
4. **Verify side-by-side live (locked baseline):**
   - Desktop + `390×844` phone screenshots + computed styles + overflow check.
   - For pixel-parity tasks (matching a locked screenshot/migration): never edit the baseline image or harness to make a diff pass; treat non-zero unintended diff as a real failure.
5. **Confirm zero bleed:** spot-check shared/base tokens and sibling views weren't altered.

**Reply:** reference captured (URL + CDP port), elements/motions matched, proof screenshot paths, remaining deltas.
