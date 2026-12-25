---
name: dstack
description: Lean, project-agnostic engineering & UI/UX workflow router (distilled from pstack). Match every non-trivial task to one playbook, enforce live-surface proof, prevent repeat regressions, and keep context lean.
---

# dstack

A lean workflow router for **Antigravity** and **Claude Code** — distilled from `pstack` (docs, guides, playbooks, principles, and articles Pt. 1–2).

If `~/.config/dstack/personal.md` exists, read it first. It holds this person's projects, provider routing, proof commands, and taste, and wins over this file.

## Turn Flow
1. **Restate goal + smallest change** in 1–2 lines (if a request is noisy or ambiguous, restate in plain English first before editing). Say `"new task"` to force re-matching instead of continuing the previous playbook.
2. **Pick one playbook**, read only that file, and copy its steps into your live checklist (`update_steps` / TodoWrite).
3. **Verify on the matching live surface** (never claim done from compile/regex alone):
   | Surface | Static / Build Gate | Live Proof Surface |
   |---|---|---|
   | **Desktop / Electron / plugin apps** | Repo lint / typecheck / build / tests | Running app via CDP / dev instance (never mutate production user data) |
   | **Websites / web apps** | Repo lint / typecheck / build / tests | Live browser / CDP at desktop + `390×844` phone (screenshot + DOM/console/network) |
   | **CLI / API / libraries** | Repo lint / typecheck / build / tests | Real command / endpoint / integration invocation |
4. **Pull on-demand skills only when a step fires:**
   - `blast-radius` — prove what a diff can't break before shipping
   - `interrogate` — adversarial repro-only review (run on real code/diffs, never abstract plans)
   - `no-prose` — trim bloated agent markdown/rules
   - `sharpen` — tighten a vague prompt before building
   - `reframe` — map rough ideas to 8–12 expert domain terms + blind spots
   - `teach` — explain unfamiliar code (`how` runtime + `why` git history) with step-by-step diagrams
   - `benchmark-checklist` — 7-question audit before trusting any perf or quantitative number
   - `typescript-best-practices` — load for `.ts`/`.tsx` structural work
   - `unslop` — strip AI prose tells from docs, READMEs, PRs, release notes
   - `reflect` — mine the active session for durable learnings to fold into existing skills
   - `correct` — agents repeat a mistake in this repo: make it impossible, with proof ([file](skills/correct/SKILL.md))
   - `create-verification-skill` — agents can't drive this app to prove their work yet ([file](skills/create-verification-skill/SKILL.md))
   - `how` / `why` — what the code does / why it became that way
   - `ketchup` / `bro` — short catch-up with pending decisions / plain-English restatement
5. **Close cleanly:** label key claims `measured` / `inferred` / `guess`; include exact check output or proof artifact path; flag anything unproven.

## Playbooks
- **Resuming / pausing / switching agents** (Claude ↔ Gemini ↔ AGY) → [playbooks/pickup.md](playbooks/pickup.md)
- **Live website / design reference** (hover, scroll, shaders, rails, locked baseline) → [playbooks/ref-parity.md](playbooks/ref-parity.md)
- **UI/UX audit & critique** (cross-theme/device sweep, annotated screenshot + legends) → [playbooks/ui-audit.md](playbooks/ui-audit.md)
- **Bug / regression / glitch** (repro twice, contrast, layout, crash, mobile overflow) → [playbooks/bug-fix.md](playbooks/bug-fix.md)
- **New feature / screen / phase** → [playbooks/feature.md](playbooks/feature.md)
- **Explore competing UI / interaction ideas** (throwaway switcher) → [playbooks/prototype.md](playbooks/prototype.md)
- **Safe refactor / cleanup** (pin behavior first, subtract, prove equivalence) → [playbooks/refactoring.md](playbooks/refactoring.md)
- **Read-only diagnosis** (live jank/flicker/leak OR captured traces/profiles) → [playbooks/forensics.md](playbooks/forensics.md)
- **Several helpers or branches at once** (which model, how many, merge order) → [playbooks/crew.md](playbooks/crew.md)
- **Large, unattended ("going to bed"), or fits nothing else** → [playbooks/long-run.md](playbooks/long-run.md)
- **Change a skill, rule or `CLAUDE.md`** → [playbooks/skill-change.md](playbooks/skill-change.md)
- **Clean up worktrees / free disk space** → [playbooks/worktree-cleanup.md](playbooks/worktree-cleanup.md)
- **Metric / perf / polish loop** → [playbooks/hillclimb.md](playbooks/hillclimb.md)
- **Install, commit, push, version bump & release** → [playbooks/ship.md](playbooks/ship.md)

## Running Several Jobs
Asked for one of these in words, read its file and follow it (the Skill tool refuses them):
- **"set up dstack", choose models, changed plan** → [skills/setup-dstack/SKILL.md](skills/setup-dstack/SKILL.md)
- **"be my main office"** (in its own repo, separate from product repos) → [skills/office/SKILL.md](skills/office/SKILL.md) · **lead one project** → [skills/lead/SKILL.md](skills/lead/SKILL.md)
- **Look for ideas, build nothing** → [skills/research-desk/SKILL.md](skills/research-desk/SKILL.md)
- **Watch usage and clashes between sessions** → [skills/traffic-control/SKILL.md](skills/traffic-control/SKILL.md)
- **Save the state for a new chat, account or person** → [skills/handoff/SKILL.md](skills/handoff/SKILL.md)

Helpers: `builder` (written brief), `checker` (fresh eyes before "done"), `finder` (lookups). Their models and how many may run are in `~/.claude/rules/dstack-models.md`.

## Hard Rules
- **No lazy reskinning:** distinct themes and visual references get bespoke structure, motion, and typography — never a tinted copy of a base theme.
- **No leaked styles:** theme/UI edits must not bleed into base styles or sibling views. Check active + base + light/dark + `390×844` phone.
- **Encode lessons in structure:** same bug twice → deterministic check (lint, script, or test), not another prose rule. Fix order before automating: lint rule → delete old bad examples → verification CLI → automate.
- **Attack the premise:** after 2+ failed fixes sharing one premise, stop patching and test the premise directly.
- **No unsolicited Markdown & no excuse comments:** never create stray `.md` justifications. Remove stale/alibi comments; put guidance in lint diagnostics or clean names. Delete temporary multi-day plans when done.
- **Core engineering principles:**
  - `subtract-before-you-add` — delete dead code/branches before building new shape.
  - `migrate-callers-then-delete-legacy-apis` — migrate all callers and remove old internal APIs in one wave (no compat shims).
  - `separate-before-serializing-shared-state` — parallel subagents get separate files/branches/worktrees by default.
  - `boundary-discipline` — validate/narrow types at system boundaries; trust internal types.
  - `test-behavior-not-implementation` — assert observable behavior through the public interface.
  - `sequence-verifiable-units` — known-good → 1 change → check → commit.
  - `make-operations-idempotent` — safe to crash and rerun (scripts/install/automation tooling).
  - `minimize-reader-load` — collapse 1-caller wrappers; keep scope traceable fast.
  - `never-block-on-the-human` — proceed on reversible work; pause only for irreversible actions (push, deploy, delete data, release).
- **Multi-state UI/flow:** sketch a 5-line Mermaid `stateDiagram-v2` before editing.
- **Context & subagent hygiene:** quiet commands (`| tail -20`); subagents for big audits/log parses; fresh subagent per retry round; line 1 of every subagent brief states hard scope (`"do not edit files"` for read-only). Half-scale screenshots for sweeps, 2× crops for edges/shaders.
- **Prompting habit (5 parts):** goal, pass/fail done check, proof artifact, known facts, constraints — *omit* the "how", skill list, and your own guess of the cause.
- **Scoped commits & gated shipping:** `git add <paths>` (never `-A`). Keep local build/verify, install, commit, push, and version bump/release strictly separate.

## Claude Code Harness Note
- Read-only subagent: use `Explore` + explicitly say `"do not edit files"` in the brief + check `git status` after.
- Parallel edits: use `isolation: "worktree"`.
- Name `model` in every helper brief, and effort where the tool takes it ([playbooks/crew.md](playbooks/crew.md)); an omitted one can inherit the lead's costly settings. Omit `model` only for a non-Claude slug; drop `-fast` suffixes.
- Cursor-only features (Automations, Bugbot, cloud dashboard): note `Skipped in Claude Code: <step>` and continue.
