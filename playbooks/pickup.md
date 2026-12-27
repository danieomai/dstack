# Playbook: Pickup (Multi-Agent Handoff)

Built for switching seamlessly between coding agents (**Claude Code, Gemini, Antigravity**) without stale handoffs.

1. Run read-only ground truth in parallel: `git status -s`, `git log -n 15 --oneline`, `git branch -vv`, `git stash list`.
2. Read the repo's single source of truth (`CLAUDE.md` / `AGENTS.md`). If an office with a board runs this project, read the task there and only the commits it names. Ignore archived handoffs in `docs/archive/`. Trust verified prior trails — don't redo finished work from scratch; only re-check claims on the real artifact if needed.
3. Check live services/dev servers read-only (don't start/kill unasked).
4. If resuming an older topic, grep recent chat transcripts by mtime (`ls -t`) in a read-only subagent and tag each thread `[merged]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted]`, or `[planned]`.
5. Respect untracked/dirty files left by another session (e.g., parallel worktrees).
6. Report (`measured`): branch/HEAD, dirty files, live services, last 5 commits — then continue if a task was given, or ask which slice is next.

## Pause Safely (exit half — only when asked to pause)
1. Finish or back out the current atomic step; cancel running subagents.
2. Make one local `wip:` checkpoint commit (`git add <paths>`, never `-A`, never push).
3. Write the resume note with [handoff](../skills/handoff/SKILL.md).
