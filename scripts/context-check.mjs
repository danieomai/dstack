#!/usr/bin/env node
// Claude Code UserPromptSubmit hook: speaks up once per 50k tokens when a chat has grown past the limit (default 150k).
// Every call sends the whole chat again, so a long one eats the week's usage. Turn it on in the project's .claude/settings.json.
import { closeSync, fstatSync, mkdirSync, openSync, readFileSync, readSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

try {
  const { transcript_path, session_id } = JSON.parse(readFileSync(0, "utf8"));
  const limit = Number(process.env.CONTEXT_LIMIT || 150000);
  const fd = openSync(transcript_path, "r");
  const { size } = fstatSync(fd);
  const tail = Buffer.alloc(Math.min(size, 4_000_000));
  readSync(fd, tail, 0, tail.length, size - tail.length);
  closeSync(fd);

  let tokens = 0;
  for (const line of tail.toString("utf8").split("\n").reverse()) {
    let e;
    try { e = JSON.parse(line); } catch { continue; }
    if (e.subtype === "compact_boundary") break;
    const u = !e.isSidechain && e.type === "assistant" && e.message?.usage;
    if (!u) continue;
    tokens = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
    if (tokens) break;
  }

  const dir = join(homedir(), ".cache/dstack/context");
  const said = join(dir, String(session_id).replace(/[^\w-]/g, "_"));
  if (tokens < limit) rmSync(said, { force: true });
  else {
    const step = String(Math.floor((tokens - limit) / 50000));
    let before = "";
    try { before = readFileSync(said, "utf8"); } catch {}
    if (before !== step) {
      mkdirSync(dir, { recursive: true });
      writeFileSync(said, step);
      const text = `This chat holds ${Math.round(tokens / 1000)}k tokens, and every call sends them again. At the next finished step, save the state and suggest a fresh chat. Give clear jobs to the builder.`;
      console.log(JSON.stringify({ systemMessage: text, hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: text } }));
    }
  }
} catch {} // a broken check must never stop a prompt
