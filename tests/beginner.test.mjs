import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

test("the documented first exchange validates offline with a one-word reply", (t) => {
  const docs = readFileSync(new URL("../skills/generate-lesson/references/workspace.md", import.meta.url), "utf8");
  const [draft, batch] = Array.from(docs.matchAll(/```json\n([\s\S]*?)\n```/g), m => JSON.parse(m[1]));
  const root = mkdtempSync(join(import.meta.dirname, "lesson-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, "workspace");
  const cli = (...args) => JSON.parse(execFileSync("lines-aloud-lesson", args, { encoding: "utf8" }));
  cli("init", dir, "--language", "hr", "--base", "en", "--level", "absolute_beginner");
  writeFileSync(join(dir, "draft.json"), JSON.stringify(draft));
  assert.equal(cli("validate", dir, "--draft").valid, true);
  const pending = cli("tokens", dir, "--pending", "--limit", "5");
  assert.equal(pending.sentences[1].words.length, 1);
  const file = join(root, "batch.json");
  writeFileSync(file, JSON.stringify(batch));
  assert.equal(cli("lexicon", "merge", dir, "--file", file).remainingCount, 0);
  cli("validate", dir);
});

test("the CLI prints the writing rules the skill refers to", () => {
  const guidance = (...args) => execFileSync("lines-aloud-lesson", ["guidance", ...args], { encoding: "utf8" });
  const text = guidance("--language", "hr", "--level", "A0", "--base", "en", "--stage", "early");
  for (const heading of ["# Planning", "# Core rules", "# This lesson", "# Vocabulary"]) assert.ok(text.includes(heading), heading);
  assert.doesNotMatch(guidance("--language", "hr", "--level", "B1", "--source", "keep"), /# This lesson/);
});
