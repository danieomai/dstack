# Playbook: Ship (Install / Commit / Push / Release)

Strictly separate these four gates — never run a later gate without explicit confirmation.

1. **Gate 1 — Verify (always):**
   - Repo lint, typecheck, build, and tests passing + live-surface proof for UI/runtime edits.
   - **Diff hygiene pass (for non-trivial diffs):** spawn a *separate read-only reviewer* to scan `git diff` for excuse/alibi comments (`MUST KILL` unless external platform/API quirk or license header) and suspect lint/`@ts-ignore` suppressions hiding real bugs. Run `unslop` on any README/release/PR prose. Delete any completed temporary plan files.
2. **Gate 2 — Local install / staging (when applicable & asked):**
   - Run the project's install/deploy-local script and verify the running artifact.
3. **Gate 3 — Commit (local, scoped):**
   - No AI credit wanted: `scripts/no-ai-credit --install <repo>` once per repo and computer; it refuses the push. Before rewriting history, `--count` gives the size.
   - `git add <explicit paths>` (never `-A`), conventional commit message (`feat(scope): ...` / `fix(scope): ...`). Name the issue it fixes (`#12`), and close that issue once the commit is in `main`.
   - Several branches go into one base: land them one at a time, each only when `scripts/merge-check BASE BRANCH --tests SHA --checked SHA --then NEXT` says READY.
4. **Gate 4 — Push / Version bump / Release (ONLY when explicitly asked):**
   - Bump version + changelog, build release artifact, verify archive contents (no secrets, user data, or stray files), tag, and push.
