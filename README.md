# dstack

A lean, project-agnostic engineering and UI/UX workflow router for **Antigravity** and **Claude Code** — distilled from `pstack` (docs, guides, playbooks, principles, and articles Pt. 1–2).

One router (`SKILL.md`), 14 task-scoped playbooks (`playbooks/`), 22 on-demand skills (`skills/`), 3 helpers (`agents/`) and 4 scripts (`scripts/`). No framework lock-in, no bloated always-on context.

## Install

```bash
git clone https://github.com/danieomai/dstack.git ~/Developer/dstack
cd ~/Developer/dstack
./install.sh --dry-run   # preview symlinks
./install.sh             # symlink into ~/.agents/skills/ and ~/.claude/skills/
```

A real folder in the way is skipped. `./install.sh --adopt` moves it to `~/.agents/skills-archive/` first.

Then start a new Claude Code session and say **"set up dstack"** (or type `/setup-dstack`). It asks which plan you are on, shows which model does what, and writes:

- `~/.claude/rules/dstack-models.md`: one line per role, loaded in every session
- `~/.claude/agents/`: the `builder`, `checker` and `finder` helpers, on the models you chose

Run it again when your plan changes; your own choices stay. The number of helpers and sessions per plan is a starting guess, so adjust it to what you measure.

### Make it yours

Everything personal stays in one local folder, `~/.config/dstack/`, so there is only this one dstack to pull and push:

| File | What it holds |
|---|---|
| `personal.md` | Projects, provider routing, proof commands and taste. The router reads it first and it wins |
| `RULES.md` | Rules for every session. `install.sh` links it as `CLAUDE.md`, `GEMINI.md` and `AGENTS.md` in your home folder |
| `private-words.txt` | One word per line that must never appear in this repo. `tests/check.mjs` fails on them |

All three are optional. A lesson that would help anyone goes into this repo; a fact about you or your projects goes there. On a second computer, copy the folder and run `./install.sh`.

To add a playbook: write `playbooks/<name>.md`, add one line to `SKILL.md` and one here, then run `node tests/check.mjs`. It fails if a file isn't linked, and tries install and setup in a throwaway home folder.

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
| `long-run.md` | Large or unattended work: a finish line that can fail, one change per loop, a decision log |
| `skill-change.md` | Changing a skill or rule, with a blind with/without test |
| `worktree-cleanup.md` | Removing old worktrees without losing unpushed work |
| `hillclimb.md` | Iterative improvement of one measurable metric with `decisions.tsv` |
| `pickup.md` | Multi-agent handoff, transcript recall, and `Pause Safely` checkpointing |
| `ship.md` | Strictly gated Verify → Local Install → Commit → Push/Release |

### On-Demand Skills (`skills/`)
| Skill | Purpose |
|---|---|
| `benchmark-checklist` | 7-question gate before trusting any perf or quantitative number |
| `blast-radius` | Find breakage grep misses and prove safety by running real code |
| `bro` | Plain-English, zero-jargon restatement |
| `correct` | Turn a repeated agent mistake into a check proven on a real past case |
| `create-verification-skill` | Give a project its own scripted way to drive the app and save proof |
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

### Scripts (`scripts/`)
| Script | Purpose |
|---|---|
| `long-job` | Runs a job that outlives the chat; says "running" only after two saved results, and tells dead, stuck and finished apart |
| `no-ai-credit` | Optional pre-push hook that refuses AI credit lines and counts them over all branches |
| `context-check.mjs` | Optional Claude Code hook that warns when a chat passes 150k tokens |
| `merge-check` | Says if a branch may land: the tests ran on exactly what lands, the review still covers the change, and which waiting branches need another look |

To turn on `context-check.mjs`, add this to a project's `.claude/settings.json`:

```json
{ "hooks": { "UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": "node ~/Developer/dstack/scripts/context-check.mjs", "timeout": 10 }] }] } }
```

### Running several jobs (`skills/`)
| Skill | Purpose |
|---|---|
| `setup-dstack` | Choose the plan, models and number of helpers |
| `office` | One main chat in its own repo that hands out jobs, routes across providers, checks results and reports what needs you |
| `lead` | One session leads one project |
| `research-desk` | Finds ideas, attacks them, passes on what survives; builds nothing |
| `traffic-control` | Watches usage and clashes between sessions |
| `handoff` | Saves the state so a new chat, account or person can continue |

## Philosophy
1. **Encode lessons in structure:** same mistake twice → deterministic check, lint, or test — not another prose rule.
2. **Verify on the real surface:** never call work done from compilation or regex alone.
3. **Keep context lean:** one router + load only the single playbook or skill that applies.
4. **Separate gates:** verify, commit, push, and release are strictly separate steps.

## Credits

Built on [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for what was copied or adapted, and the license.
