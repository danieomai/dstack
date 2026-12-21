#!/usr/bin/env bash
set -euo pipefail

DRY_RUN=0
if [[ "${1:-}" == "--dry-run" ]]; then
  DRY_RUN=1
fi

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGETS=("$HOME/.agents/skills" "$HOME/.claude/skills")

link_item() {
  local src="$1"
  local dst="$2"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[dry-run] ln -sfn $src $dst"
  else
    mkdir -p "$(dirname "$dst")"
    ln -sfn "$src" "$dst"
    echo "linked: $dst -> $src"
  fi
}

for target in "${TARGETS[@]}"; do
  link_item "$REPO_DIR" "$target/dstack"
  for skill_dir in "$REPO_DIR"/skills/*; do
    [[ -d "$skill_dir" ]] || continue
    skill_name="$(basename "$skill_dir")"
    link_item "$skill_dir" "$target/$skill_name"
  done
done

if [[ "$DRY_RUN" -eq 0 ]]; then
  echo "Done. Start a new session (or /clear in Claude Code) to load updated skills."
fi
