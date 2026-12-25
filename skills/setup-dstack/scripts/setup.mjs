#!/usr/bin/env node
// Writes the dstack model sheet and the helper files that follow it.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const HOME = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
const SHEET = join(HOME, "rules/dstack-models.md");
const AGENTS = join(HOME, "agents");
const MARK = "# made by dstack setup";
const MODELS = ["haiku", "sonnet", "opus", "fable"];
const EFFORTS = ["low", "medium", "high", "xhigh"];

const ROLES = {
  builder: "clear work with a written brief",
  hard: "hard logic, data safety, design; or after the builder failed the same check twice",
  checker: "fresh check before anything is called done",
  finder: "lookups",
};
const MODELS_FOR_ALL = { builder: "sonnet:medium", hard: "opus:high", checker: "opus:high", finder: "haiku" };
const PLANS = {
  pro: { ...MODELS_FOR_ALL, helpers: 1, sessions: 2 },
  max5: { ...MODELS_FOR_ALL, helpers: 2, sessions: 3 },
  max20: { ...MODELS_FOR_ALL, helpers: 3, sessions: 4 },
};

const fail = (msg) => { console.error(`setup-dstack: ${msg}`); process.exit(1); };

function checkRole(role, value) {
  if (!Object.hasOwn(ROLES, role)) fail(`no role "${role}". Roles: ${Object.keys(ROLES).join(", ")}`);
  const [model, effort, extra] = value.split(":");
  if (!MODELS.includes(model)) fail(`no model "${model}". Models: ${MODELS.join(", ")}`);
  if (extra !== undefined || (effort !== undefined && !EFFORTS.includes(effort)))
    fail(`effort in "${value}" must be one of ${EFFORTS.join(", ")} (max is left out on purpose)`);
  return value;
}
function checkCount(name, value) {
  if (!/^\d+$/.test(value ?? "") || +value > 20 || (name === "sessions" && +value < 1)) fail(`${name} must be a whole number up to 20`);
  return +value;
}

// The sheet's own lines are the saved state, so hand edits to it count too.
function readSheet() {
  if (!existsSync(SHEET)) return null;
  const text = readFileSync(SHEET, "utf8");
  if (!text.includes(MARK)) fail(`${SHEET} was not made by dstack. Move it away first.`);
  const plan = text.match(/^plan: (\S+)/m)?.[1];
  if (!Object.hasOwn(PLANS, plan ?? "")) fail(`${SHEET} has no known plan line. Delete the file and run setup again.`);
  const now = { plan, ...PLANS[plan] };
  for (const role of Object.keys(ROLES)) {
    const m = text.match(new RegExp(`^${role}: (\\S+)(?: ([^\\s(]+))?(?: \\(|$)`, "m"));
    if (m) now[role] = checkRole(role, m[2] ? `${m[1]}:${m[2]}` : m[1]);
  }
  for (const n of ["helpers", "sessions"]) {
    const m = text.match(new RegExp(`^${n}: (\\S+)`, "m"));
    if (m) now[n] = checkCount(n, m[1]);
  }
  return now;
}

const sheetText = (c) => `${MARK}. Change it with setup-dstack, or edit a line here and run setup again.
plan: ${c.plan}
${Object.entries(ROLES).map(([r, what]) => `${r}: ${c[r].replace(":", " ")} (${what})`).join("\n")}
helpers: ${c.helpers} at once in one session
sessions: ${c.sessions} working at once
Pass model and effort with every helper you start. For \`hard\`, start \`builder\` with that model and effort. Never use max effort.
`;

function agentText(name, value) {
  const [model, effort] = value.split(":");
  const src = readFileSync(join(REPO, "agents", `${name}.md`), "utf8");
  const [, head, body] = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const kept = head.split("\n").filter((l) => !/^(model|effort):/.test(l));
  return `---\n${MARK}\n${[...kept, `model: ${model}`, ...(effort ? [`effort: ${effort}`] : [])].join("\n")}\n---\n${body}`;
}

const opt = { set: [] };
const argv = process.argv.slice(2);
const next = (flag) => argv.length ? argv.shift() : fail(`${flag} needs a value`);
while (argv.length) {
  const a = argv.shift();
  if (["--show", "--dry-run", "--reset"].includes(a)) opt[a.slice(2)] = true;
  else if (a === "--set") opt.set.push(next(a));
  else if (["--plan", "--helpers", "--sessions"].includes(a)) opt[a.slice(2)] = next(a);
  else fail(`unknown option ${a}`);
}

const saved = opt.reset ? null : readSheet();
if (opt.show) {
  if (saved) console.log(sheetText(saved));
  else for (const p of Object.keys(PLANS)) console.log(sheetText({ plan: p, ...PLANS[p] }));
  process.exit(0);
}

const plan = opt.plan ?? saved?.plan ?? fail(`say which plan: --plan ${Object.keys(PLANS).join("|")}`);
if (!Object.hasOwn(PLANS, plan)) fail(`no plan "${plan}". Plans: ${Object.keys(PLANS).join(", ")}`);
const c = { plan, ...PLANS[plan] };
// Only what the person changed carries over; the rest follows the new plan.
if (saved) for (const k of Object.keys(PLANS[plan])) if (saved[k] !== PLANS[saved.plan][k]) c[k] = saved[k];
for (const s of opt.set) {
  const i = s.indexOf("=");
  if (i < 1) fail(`--set wants role=model:effort, got "${s}"`);
  c[s.slice(0, i)] = checkRole(s.slice(0, i), s.slice(i + 1));
}
for (const n of ["helpers", "sessions"]) if (opt[n] !== undefined) c[n] = checkCount(n, opt[n]);

const files = [[SHEET, sheetText(c)]];
for (const f of readdirSync(join(REPO, "agents")).filter((f) => f.endsWith(".md"))) {
  const name = f.slice(0, -3);
  files.push([join(AGENTS, f), agentText(name, c[name])]);
}
// Look at every file before writing any, so a refusal leaves nothing half done.
for (const [path] of files)
  if (existsSync(path) && !readFileSync(path, "utf8").includes(MARK)) fail(`${path} was not made by dstack. Nothing was written.`);
for (const [path, text] of files) {
  if (!opt["dry-run"]) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); }
  console.log(`${opt["dry-run"] ? "would write" : "wrote"} ${path}`);
}
console.log(`\n${sheetText(c)}`);
