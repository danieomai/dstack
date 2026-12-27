#!/usr/bin/env node
// Checks the skills' form and runs install + setup in a throwaway home folder.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = realpathSync(join(dirname(fileURLToPath(import.meta.url)), ".."));
const read = (p) => readFileSync(p, "utf8");
const files = execFileSync("git", ["-C", REPO, "ls-files", "-co", "--exclude-standard"], { encoding: "utf8" }).trim().split("\n").filter((f) => existsSync(join(REPO, f)));
const router = read(join(REPO, "SKILL.md"));
const readme = read(join(REPO, "README.md"));

for (const f of files.filter((f) => /(^|\/)SKILL\.md$|^agents\//.test(f))) {
  const head = read(join(REPO, f)).match(/^---\n([\s\S]*?)\n---\n/)?.[1];
  assert(head && /^name: \S/m.test(head) && /^description: \S/m.test(head), `${f}: needs name and description`);
}
for (const f of files.filter((f) => f.endsWith(".md")))
  for (const [, link] of read(join(REPO, f)).matchAll(/\]\(([^)#\s]+)[^)]*\)/g))
    if (!/^[a-z]+:/.test(link)) assert(existsSync(join(REPO, dirname(f), link)), `${f}: dead link ${link}`);
for (const p of readdirSync(join(REPO, "playbooks"))) {
  assert(router.includes(`playbooks/${p}`), `SKILL.md does not route to ${p}`);
  assert(readme.includes(p), `README.md does not list ${p}`);
}
for (const s of readdirSync(join(REPO, "skills"))) {
  assert(router.includes(`\`${s}\``) || router.includes(`skills/${s}/`), `SKILL.md does not mention ${s}`);
  assert(readme.includes(`\`${s}\``), `README.md does not list ${s}`);
}

// One public dstack: words from the local list must not get into it.
const list = join(homedir(), ".config/dstack/private-words.txt");
if (existsSync(list))
  for (const word of read(list).split("\n").map((w) => w.trim().toLowerCase()).filter(Boolean))
    for (const f of files) assert(!read(join(REPO, f)).toLowerCase().includes(word), `${f}: has the private word "${word}". Move it to ~/.config/dstack/personal.md`);

for (const s of readdirSync(join(REPO, "scripts"))) assert(readme.includes(`\`${s}\``), `README.md does not list ${s}`);

const home = realpathSync(mkdtempSync(join(tmpdir(), "dstack-")));
try {
  const env = { ...process.env, HOME: home };
  delete env.CLAUDE_CONFIG_DIR;
  const run = (cmd, ...a) => spawnSync(cmd, a, { env, encoding: "utf8" });
  const setup = (...a) => run("node", join(REPO, "skills/setup-dstack/scripts/setup.mjs"), ...a);
  const install = (...a) => run("bash", join(REPO, "install.sh"), ...a);
  const sheet = join(home, ".claude/rules/dstack-models.md");
  const agent = (n) => join(home, ".claude/agents", `${n}.md`);
  const live = join(home, ".agents/skills/dstack");

  // A person's own folder is never written into or lost.
  mkdirSync(live, { recursive: true });
  writeFileSync(join(live, "SKILL.md"), "mine");
  assert.equal(install().status, 0);
  assert.deepEqual(readdirSync(live), ["SKILL.md"], "install wrote inside a real folder");
  assert.match(install("--adopt", "--dry-run").stdout, /move/);
  assert(!lstatSync(live).isSymbolicLink(), "dry run changed something");
  assert.equal(install("--adopt").status, 0);
  assert.equal(realpathSync(live), REPO);
  const stamp = readdirSync(join(home, ".agents/skills-archive"))[0];
  assert.equal(read(join(home, ".agents/skills-archive", stamp, ".agents/dstack/SKILL.md")), "mine");
  assert.equal(install().status, 0, "second install");

  // Local rules are linked for every agent, and a person's own file is left alone.
  assert(!existsSync(join(home, ".claude/CLAUDE.md")));
  mkdirSync(join(home, ".config/dstack"), { recursive: true });
  mkdirSync(join(home, ".gemini"), { recursive: true });
  writeFileSync(join(home, ".config/dstack/RULES.md"), "my rules");
  writeFileSync(join(home, ".gemini/GEMINI.md"), "own");
  assert.equal(install().status, 0);
  assert.equal(read(join(home, ".claude/CLAUDE.md")), "my rules");
  assert.equal(read(join(home, ".codex/AGENTS.md")), "my rules");
  assert.equal(read(join(home, ".gemini/GEMINI.md")), "own");

  assert.notEqual(setup().status, 0, "setup without a plan must refuse");
  assert.equal(setup("--plan", "pro", "--dry-run").status, 0);
  assert(!existsSync(sheet), "dry run wrote the sheet");
  assert.equal(setup("--plan", "pro").status, 0);
  assert.match(read(agent("builder")), /^model: sonnet\neffort: medium$/m);
  assert.doesNotMatch(read(agent("finder")), /^effort:/m);
  assert.match(read(sheet), /^helpers: 1 /m);

  // Own choices survive a plan change; plan defaults move with the plan.
  assert.equal(setup("--set", "builder=opus:low").status, 0);
  assert.equal(setup("--plan", "max20").status, 0);
  assert.match(read(sheet), /^builder: opus low /m);
  assert.match(read(sheet), /^helpers: 3 /m);
  assert.equal(install().status, 0);
  assert.match(read(agent("builder")), /^model: opus\neffort: low$/m, "install lost the chosen model");
  assert.equal(setup("--plan", "pro", "--reset").status, 0);
  assert.match(read(sheet), /^builder: sonnet medium /m);

  for (const bad of [["--set", "builder=opus:max"], ["--set", "builder=gpt"], ["--set", "boss=opus"], ["--plan", "free"], ["--helpers", "-1"], ["--helpers"], ["--oops"]]) {
    const before = read(sheet);
    assert.notEqual(setup(...bad).status, 0, `accepted ${bad.join(" ")}`);
    assert.equal(read(sheet), before);
  }

  // Someone else's helper with the same name stops everything.
  writeFileSync(agent("checker"), "theirs");
  const before = read(sheet);
  assert.notEqual(setup("--plan", "max5").status, 0);
  assert.equal(read(agent("checker")), "theirs");
  assert.equal(read(sheet), before, "wrote half before refusing");

  // no-ai-credit: refuses a new credit line, lets a person with the same first name and old pushed commits through.
  const repo = join(home, "repo");
  const git = (...a) => run("git", "-C", repo, "-c", "user.name=t", "-c", "user.email=t@example.com", ...a);
  const credit = join(REPO, "scripts/no-ai-credit");
  run("git", "init", "-q", "--bare", join(home, "remote.git"));
  run("git", "init", "-q", "-b", "main", repo);
  git("remote", "add", "origin", join(home, "remote.git"));
  git("commit", "-q", "--allow-empty", "-m", "old\n\nCo-Authored-By: Claude Opus <noreply@anthropic.com>");
  assert.equal(git("push", "-q", "origin", "main").status, 0);
  assert.equal(run("bash", credit, "--install", repo).status, 0);
  git("commit", "-q", "--allow-empty", "-m", "fine\n\nCo-authored-by: Claude Dupont <claude@example.org>");
  assert.equal(git("push", "-q", "origin", "main").status, 0, "refused a person or an old commit");
  git("checkout", "-q", "-b", "new");
  git("commit", "-q", "--allow-empty", "-m", "bad\n\nGenerated with [Claude Code](https://example.com)");
  const refused = git("push", "-q", "origin", "new");
  assert.notEqual(refused.status, 0, "pushed a credit line");
  assert.match(refused.stderr, /bad\n2 commits with an AI credit line/);
  rmSync(join(repo, ".git/hooks/pre-push"));
  writeFileSync(join(repo, ".git/hooks/pre-push"), "theirs");
  assert.match(run("bash", credit, "--install", repo).stdout, /skipped/);

  // context-check: once per step, silent when small, after a compaction, or on nonsense.
  const chat = join(home, "chat.jsonl");
  const ask = (...lines) => {
    writeFileSync(chat, lines.map((l) => JSON.stringify(l)).join("\n"));
    const r = spawnSync("node", [join(REPO, "scripts/context-check.mjs")], { env, encoding: "utf8", input: JSON.stringify({ transcript_path: chat, session_id: "s" }) });
    assert.equal(r.status, 0);
    return r.stdout;
  };
  const turn = (n, more) => ({ type: "assistant", message: { usage: { input_tokens: 1, cache_read_input_tokens: n } }, ...more });
  assert.equal(ask(turn(90000)), "");
  assert.match(ask(turn(160000)), /160k/);
  assert.equal(ask(turn(170000)), "", "said it twice");
  assert.match(ask(turn(210000)), /210k/);
  assert.equal(ask(turn(300000), { type: "system", subtype: "compact_boundary" }), "");
  assert.equal(ask(turn(90000), turn(300000, { isSidechain: true })), "");
  assert.equal(ask("nonsense"), "");

  // long-job: running, finished, failed, silent and killed are told apart.
  const job = (...a) => run("bash", join(REPO, "scripts/long-job"), ...a);
  const id = `check-${process.pid}`;
  const out = join(home, "out it's.txt");
  try {
    const r = job("start", id, "--proof", out, "--", "sh", "-c", `while :; do echo "a b" >> "$0"; sleep 1; done`, out);
    assert.match(r.stdout, /: running/, r.stdout + r.stderr);
    assert.equal(job("status", id).status, 0);
    assert.equal(job("start", id, "--proof", out, "--", "true").status, 2, "started twice");
    process.kill(Number(read(join(home, ".cache/long-job", id, "pid"))), "SIGKILL");
    assert.match(job("status", id).stdout, /DEAD/);
    job("stop", id);
    assert.match(job("start", id, "--proof", out, "--", "sh", "-c", "echo why; exit 3").stdout, /FAILED with exit code 3[\s\S]*why/);
    assert.match(job("start", id, "--proof", join(home, "none"), "--wait", "0", "--", "sleep", "30").stdout, /NOT CONFIRMED/);
    job("stop", id);
    assert.match(job("start", id, "--proof", out, "--", "true").stdout, /finished/);
  } finally {
    job("stop", id);
  }
} finally {
  rmSync(home, { recursive: true, force: true });
}
console.log("dstack: all checks passed");
