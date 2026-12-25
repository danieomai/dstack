#!/usr/bin/env node
// Checks the skills' form and runs install + setup in a throwaway home folder.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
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
} finally {
  rmSync(home, { recursive: true, force: true });
}
console.log("dstack: all checks passed");
