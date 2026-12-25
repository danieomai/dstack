# Playbook: Worktree Cleanup

Deletes work with no review to catch a slip, so the steps below are the review.

1. Record free space (`df -h /`), then list with `git worktree list --porcelain` in each repo. Never type the paths from memory.
2. For each one note: size, uncommitted files (`git status -s`), commits not on any remote (`git log HEAD --not --remotes --oneline`), whether its branch is merged, and which open session uses it.
3. Sort them:
   - **Remove:** clean, everything pushed or merged, no session using it.
   - **Ask:** uncommitted edits or unpushed commits. Show what would be lost.
   - **Keep:** in use, pinned, or unclear.
4. Remove with plain `git worktree remove <path>`. If git refuses, that is an **Ask**, not a reason for `--force`. Then `git worktree prune`. Branches stay.
5. Record free space again.

**Reply:** space before and after, what went, and one reason for each one kept.
