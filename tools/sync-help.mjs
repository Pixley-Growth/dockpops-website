#!/usr/bin/env node
// Copies the in-app help's English topics (DockPops repo: docs/help/*.md) into content/help/en/,
// where the /help pages are built from. The app's help is the one source: edit the topic there,
// then run this and commit the copies here (Vercel builds this repo alone, so the copies are checked in).
//
//   node tools/sync-help.mjs            copy (and delete copies whose source is gone)
//   node tools/sync-help.mjs --check    exit 1 if a copy differs from its source
//   DOCKPOPS_HELP=/path/to/docs/help    the source folder (default: ../../docs/help from this repo)
import { readFileSync, readdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(process.env.DOCKPOPS_HELP ?? join(root, "../../docs/help"));
const target = join(root, "content/help/en");
const check = process.argv.includes("--check");

if (!existsSync(source)) {
  console.error(`No help sources at ${source}. Set DOCKPOPS_HELP to the DockPops repo's docs/help.`);
  process.exit(2);
}
const md = (dir) => readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
const wanted = md(source);
const changed = [];
for (const f of wanted) {
  const text = readFileSync(join(source, f), "utf8");
  const path = join(target, f);
  if (!existsSync(path) || readFileSync(path, "utf8") !== text) {
    changed.push(f);
    if (!check) writeFileSync(path, text);
  }
}
const stale = md(target).filter((f) => !wanted.includes(f));
if (!check) for (const f of stale) rmSync(join(target, f));
const all = [...changed, ...stale.map((f) => `${f} (removed)`)];
if (check) {
  if (all.length) {
    console.error(`Help copies out of date:\n  ${all.join("\n  ")}\nRun: node tools/sync-help.mjs`);
    process.exit(1);
  }
  console.log(`Help copies match ${source} (${wanted.length} topics).`);
} else {
  console.log(all.length ? `Updated:\n  ${all.join("\n  ")}` : `Already up to date (${wanted.length} topics).`);
}
