---
name: interrogate
description: Adversarial diff or design review where only findings proven by a running repro survive. Use for "interrogate", "adversarial review", "try to break this", or stress-testing a change before committing or releasing.
---

# Interrogate

Try to break the change or design. Report findings only — do not apply fixes unless asked.

## Rules
- **Only proven findings survive.** Every reported issue must include the exact command run, the output it printed, and the output the intent requires.
- **Skip everything unrun:** style, naming, refactoring preferences, and hypothetical risks that need a future change to matter.
- **"No verified findings" is a valid result.**

## Steps
1. Scope = what the user names, else current branch diff + uncommitted changes from merge base.
2. Restate the intent in 1–2 sentences from the user's message and commit history. Ask only if genuinely ambiguous.
3. Hunt for ways to break the intent (spawn an independent `research`/`self` subagent if the diff is large or contested, without biasing it toward your assumptions):
   - Edge inputs (`null`, `NaN`, empty arrays, missing optional fields like `exitTime`, negative/zero P&L).
   - Host/framework collisions, timing/async races, transform/state resets, mobile (`390×844`) & light/dark polarity.
   - Data safety (mutating production/user data, lookahead leakage in quantitative code, unguarded persistence writes).
4. Run every candidate repro against real code (Node/Python script, `tests/test.cjs`, or read-only CDP probe).
5. Re-run each surviving finding's command once to confirm it truly fails and breaks the intent. Deduplicate by root cause.

## Reply format
- **Intent** (1–2 lines).
- **Verified findings** (title, exact command, printed output, required output, how it breaks intent). Or: `No verified findings`.
- **Dropped** (count of hypotheses dropped because they passed or couldn't be reproduced).
