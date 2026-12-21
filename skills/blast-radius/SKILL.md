---
name: blast-radius
description: Find what a change could break outside the diff before it ships, and prove the one fact it's safe because of by running real code. Use for "blast radius of X", "what could this break", or reviewing a small diff you don't trust.
---

# Blast Radius

Listing callers isn't the job — grep already does that. Find the breakage **grep misses** and prove safety by running code, not writing a convincing paragraph.

## Proof ladder (climb as high as is cheap; state where you stopped)
1. You said so (worthless alone).
2. Pointed at a real `file:line` or library source.
3. Walked the failure step by step and showed it can't happen.
4. **Ran it** — small script or test calling the real code that fails loud if wrong.
5. **Reproduced it** in the running app (live UI / CLI / integration environment).

## Steps
1. Read the diff and list what changed *implicitly* (not just named symbols).
2. **Find the one fact it's safe because of** (e.g. "this only resets already-dead cache entries"). Spend most effort here instead of listing vague maybes.
3. **Check where grep stops:**
   - Wire / JSON / data shapes (e.g. Yahoo Finance `{ ms, price }` vs `{ p }`, CSV columns, vault frontmatter).
   - Host / framework collisions (e.g. prototype overrides, `canvas.width` resetting `ctx` transform, CSS load order & `!important`).
   - Concatenation & bundling order (`src/*.js` → `plugin/main.js`), timing/microtasks, unmount/teardown.
   - Downstream consumers 2–3 hops out, or another tool reading the same bytes.
4. **Prove that one fact** with a runnable check (Step 4–5). Never cite an unproven caller or API.
5. Separate **Confirmed risks** (likelihood + cost + `file:line` + repro output) from **Cleared**.

## Reply format
- **What it does** (including non-obvious behavior).
- **The one safety fact** + ladder rung + command/output proof (or mark `UNPROVEN`).
- **Risks** (proven only, with `file:line` and repro).
- **Cleared** (what you checked and ruled out).
- **Before shipping** (cheapest test/repro that catches the real bug).
