# dstack

A lean, project-agnostic engineering and UI/UX workflow router for **Antigravity** and **Claude Code** — distilled from `pstack` (docs, guides, playbooks, principles, and articles Pt. 1–2).

One router (`SKILL.md`), 11 task-scoped playbooks (`playbooks/`), and 14 on-demand standalone skills (`skills/`). No framework lock-in, no team/Slack/PR-fleet ceremony, no bloated always-on context.

## Install

```bash
git clone https://github.com/danieomai/dstack.git ~/Developer/dstack
cd ~/Developer/dstack
./install.sh --dry-run   # preview symlinks
./install.sh             # symlink into ~/.agents/skills/ and ~/.claude/skills/
```

Start a new session (or `/clear` in Claude Code) so the agent loads the skill list.

## What's Inside

### Router
- `SKILL.md` — 5-step turn flow, 5-part prompting habit, core engineering principles, subagent scope rules, and Claude Code harness notes.

### Playbooks (`playbooks/`)
| Playbook | When to use |
|---|---|
| `bug-fix.md` | Bugs, regressions, flaky UI/timing glitches (repro twice, root fix, lock in) |
| `feature.md` | New features, screens, or design phases |
| `prototype.md` | Throwaway A/B/C variants behind a switcher before committing |
| `refactoring.md` | Behavior-preserving cleanup (pin → subtract → migrate → prove) |
| `ref-parity.md` | Live website/design reference parity via CDP (pixels + motion + locked baseline) |
| `ui-audit.md` | UI/UX audit across desktop, mobile (`390×844`), light/dark, and annotated shots |
| `forensics.md` | Read-only live diagnosis and captured-trace (`trace-forensics`) analysis |
| `crew.md` | Several helpers at once: how many, which model, merge order, long tests (trial) |
| `hillclimb.md` | Iterative improvement of one measurable metric with `decisions.tsv` |
| `pickup.md` | Multi-agent handoff, transcript recall, and `Pause Safely` checkpointing |
| `ship.md` | Strictly gated Verify → Local Install → Commit → Push/Release |

### On-Demand Skills (`skills/`)
| Skill | Purpose |
|---|---|
| `benchmark-checklist` | 7-question gate before trusting any perf or quantitative number |
| `blast-radius` | Find breakage grep misses and prove safety by running real code |
| `bro` | Plain-English, zero-jargon restatement |
| `how` | Senior-engineer runtime walkthrough (read-only subagent) |
| `interrogate` | Adversarial review where only findings proven by a running repro survive |
| `ketchup` | Short (<100-word) read-only catch-up listing pending decisions and risk |
| `no-prose` | Audit and trim bloated agent-facing markdown (`CLAUDE.md`, `SKILL.md`, rules) |
| `reflect` | Mine the active session for durable learnings to fold into existing skills |
| `reframe` | Map rough ideas to 8–12 ranked expert domain terms and blind spots |
| `sharpen` | Deepen a vague prompt before executing |
| `teach` | Orchestrates `how` + `why` with step-by-step diagrams |
| `typescript-best-practices` | 16-rule TS table + `references/patterns.md` |
| `unslop` | 33-rule AI-slop stripper for docs, PRs, READMEs, and release notes |
| `why` | Answer "why is X shaped this way" strictly from git/PR history |

## Philosophy
1. **Encode lessons in structure:** same mistake twice → deterministic check, lint, or test — not another prose rule.
2. **Verify on the real surface:** never call work done from compilation or regex alone.
3. **Keep context lean:** one router + load only the single playbook or skill that applies.
4. **Separate gates:** verify, commit, push, and release are strictly separate steps.

## Credits

Built on [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for what was copied or adapted, and the license.
