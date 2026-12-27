#!/usr/bin/env bash
# Links dstack into Claude Code and Antigravity.
#   --dry-run  show what would happen
#   --adopt    move a real folder that is in the way to skills-archive, then link
set -euo pipefail

DRY_RUN=0
ADOPT=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --adopt) ADOPT=1 ;;
    *) echo "unknown option: $arg" >&2; exit 2 ;;
  esac
done

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ARCHIVE="$HOME/.agents/skills-archive/$(date +%Y%m%d-%H%M%S)"
SKIPPED=0

link_item() {
  local src="$1" dst="$2"
  # ln would put the link *inside* a real folder, so a real folder is moved or skipped.
  if [[ -e "$dst" && ! -L "$dst" ]]; then
    if [[ "$ADOPT" -eq 0 ]]; then
      echo "skipped: $dst is a real folder (--adopt moves it to skills-archive)"
      SKIPPED=1
      return
    fi
    local kept="$ARCHIVE/$(basename "$(dirname "$(dirname "$dst")")")/$(basename "$dst")"
    if [[ "$DRY_RUN" -eq 1 ]]; then
      echo "[dry-run] move $dst -> $kept"
    else
      mkdir -p "$(dirname "$kept")"
      mv "$dst" "$kept"
      echo "kept: $kept"
    fi
  fi
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[dry-run] link $dst -> $src"
  else
    mkdir -p "$(dirname "$dst")"
    ln -sfn "$src" "$dst"
    echo "linked: $dst -> $src"
  fi
}

for target in "$HOME/.agents/skills" "$HOME/.claude/skills"; do
  link_item "$REPO_DIR" "$target/dstack"
  for skill_dir in "$REPO_DIR"/skills/*/; do
    skill_dir="${skill_dir%/}"
    link_item "$skill_dir" "$target/$(basename "$skill_dir")"
  done
done

# Your own always-on rules, if you keep them: one local file for every agent.
if [[ -f "$HOME/.config/dstack/RULES.md" ]]; then
  for target in "$HOME/.claude/CLAUDE.md" "$HOME/.gemini/GEMINI.md" "$HOME/.codex/AGENTS.md"; do
    link_item "$HOME/.config/dstack/RULES.md" "$target"
  done
fi

if [[ "$DRY_RUN" -eq 0 ]]; then
  if [[ -f "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/rules/dstack-models.md" ]]; then
    node "$REPO_DIR/skills/setup-dstack/scripts/setup.mjs" > /dev/null && echo "helpers refreshed with your saved models"
  else
    echo "Next: say \"set up dstack\" in Claude Code to choose models and install the helpers."
  fi
  echo "Start a new session to load the changes."
fi
[[ "$SKIPPED" -eq 0 ]] || echo "Some folders were skipped, see above."
