# Playbook: Prototype (Throwaway Exploration)

Use when exploring **novel UI, layout, interaction, hover motion, or shader ideas** before committing to production code. Explicitly *inverts* smallest-diff rules inside an isolated scratch dir.

1. **Isolate:** put throwaway sketches in a scratch dir or behind one temporary dev switcher — never pollute base or shared production styles.
2. **Build 2–3 genuinely different variants** (labeled A / B / C), not tiny parameter tweaks of the same shape.
3. **Exercise and capture live:** drive every variant on the matching running surface; screenshot each variant and measure real timing/layout/hover behavior.
4. **Decide empirically:** pick the winner (or graft the single best idea from a runner-up). Never run adversarial reviews on abstract plans — judge the real running variants.
5. **Clean up:** delete the throwaway variants and switcher, then build the chosen design cleanly via [feature.md](feature.md).

**Reply:** variant screenshots side-by-side (A/B/C), measured differences, recommended pick + tradeoffs, next step once chosen.
