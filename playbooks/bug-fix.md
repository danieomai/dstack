# Playbook: Bug Fix

Every shipped line traces to runtime evidence. Fix at the root, not the symptom.

1. **Reproduce first** on the matching surface (running app via CDP/dev instance for UI bugs; browser/CDP for web apps; failing test for logic). Never guess when a repro is reachable.
   - For flaky UI/shader/timing bugs: reproduce the exact discriminating symptom **twice** with a clean reset between runs (never force state via DOM injection).
2. **Isolate the mechanism:** check `git log -n 10` for regressions, binary-search with runtime/DOM/console evidence, eliminate hypotheses until one survives.
3. **Attack the premise:** if 2+ fixes sharing one premise fail the same check, stop patching — write the premise down and test it directly.
4. **Fix once at the root:** grep every caller of the shared function/CSS rule before editing. A guard is only valid if the state is legitimate — otherwise it hides the bug.
5. **Verify on the same surface** — plus check neighbors that often regress:
   - Desktop + `390×844` mobile + light/dark schemes + zero console errors.
   - Confirm the fix with an independent read-only check (baseline fails twice → patched build passes twice).
6. **Lock it in:** add a behavior test (or a deterministic lint/check rule if this bug happened twice). Delete any dead workaround examples so agents don't copy them.

**Reply:** what broke, root cause, fix, exact failing→passing output / proof artifact path.
