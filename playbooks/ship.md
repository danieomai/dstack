# Playbook: Ship (Install / Commit / Push / Release)

Strictly separate these four gates — never run a later gate without explicit confirmation.

1. **Gate 1 — Verify (always):**
   - Repo lint, typecheck, build, and tests passing + live-surface proof for UI/runtime edits.
   - **Diff hygiene pass (for non-trivial diffs):** spawn a *separate read-only reviewer* to scan `git diff` for excuse/alibi comments (`MUST KILL` unless external platform/API quirk or license header) and suspect lint/`@ts-ignore` suppressions hiding real bugs. Run `unslop` on any README/release/PR prose. Delete any completed temporary plan files.
2. **Gate 2 — Local install / staging (when applicable & asked):**
   - Run the project's install/deploy-local script and verify the running artifact.
3. **Gate 3 — Commit (local, scoped):**
   - `git add <explicit paths>` (never `-A`), conventional commit message (`feat(scope): ...` / `fix(scope): ...`).
4. **Gate 4 — Push / Version bump / Release (ONLY when explicitly asked):**
   - Bump version + changelog, build release artifact, verify archive contents (no secrets, user data, or stray files), tag, and push.
