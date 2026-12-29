import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { en } from "../../i18n/en";

/* The help topics, read at build time from content/help/en/ (copies of the app's docs/help,
   kept in step by tools/sync-help.mjs). One topic per file, except where the Mac App Store
   version and the direct download differ: then the topic has a "-mas" and a "-complete" file,
   shown as one page with a switch between them. */

const DIR = join(process.cwd(), "content/help/en");

/** A topic's web address. The anchor the app uses, except where that name is retired. */
const SLUG_OVERRIDES: Record<string, string> = { smartypops: "app-suggestions" };

export type Build = "mas" | "complete";

export type Topic = {
  /** "add-pops-to-dock": the page is /help/<slug>. */
  slug: string;
  /** The file name without its build suffix, e.g. "06-add-pops-to-dock" (what topics link to). */
  base: string;
  title: string;
  /** The first paragraph as plain text, for the meta description. */
  description: string;
  /** The body (no H1, no anchor comment), or one per build. */
  body: string | Record<Build, string>;
};

/** The app's help writes to dockpops@applacat.com; the website's support address is the
 *  site's own (owner, 2026-12-29). Swapped here so the copies stay byte-identical to the app's. */
const read = (file: string) =>
  readFileSync(join(DIR, file), "utf8").replaceAll("dockpops@applacat.com", en.support.email);

function parse(text: string) {
  const title = text.match(/^# (.+)$/m)?.[1].trim() ?? "";
  const anchor = text.match(/<!--\s*anchor:\s*([\w-]+)\s*-->/)?.[1] ?? "";
  const body = text
    .replace(/^# .+$/m, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
  return { title, anchor, body };
}

/** Markdown to plain text, for descriptions. */
export function plain(md: string) {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|\*|`)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function describe(body: string) {
  const para = body.split(/\n\s*\n/).find((p) => /^[A-Za-z*]/.test(p.trim())) ?? "";
  const text = plain(para);
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

let cache: { index: { title: string; description: string; body: string }; topics: Topic[] } | null = null;

export function loadHelp() {
  if (cache) return cache;
  const files = readdirSync(DIR).filter((f) => f.endsWith(".md")).sort();
  const groups = new Map<string, Partial<Record<Build | "one", string>>>();
  for (const f of files) {
    const m = f.match(/^(.+?)(?:-(mas|complete))?\.md$/)!;
    const g = groups.get(m[1]) ?? {};
    g[(m[2] as Build) ?? "one"] = f;
    groups.set(m[1], g);
  }
  let index = { title: "", description: "", body: "" };
  const topics: Topic[] = [];
  for (const [base, g] of groups) {
    if (g.one) {
      const { title, anchor, body } = parse(read(g.one));
      if (anchor === "index") {
        // The index's closing line points at the Help menu's search field, which the web doesn't
        // have: the page keeps everything above the rule and adds its own footer.
        index = { title, description: describe(body), body: body.split(/^---$/m)[0].trim() };
        continue;
      }
      topics.push({ slug: SLUG_OVERRIDES[anchor] ?? anchor, base, title, description: describe(body), body });
    } else if (g.mas && g.complete) {
      const mas = parse(read(g.mas));
      const complete = parse(read(g.complete));
      topics.push({
        slug: SLUG_OVERRIDES[mas.anchor] ?? mas.anchor,
        base,
        title: mas.title,
        description: describe(mas.body),
        body: { mas: mas.body, complete: complete.body },
      });
    } else {
      throw new Error(`Help topic ${base} has only one build's file.`);
    }
  }
  cache = { index, topics };
  return cache;
}

/** Where a topic's link to "06-add-pops-to-dock.md" (or "…-mas.md") goes on the web. */
export function hrefForHelpFile(target: string): string | null {
  const m = target.match(/^([^#]+?)(?:-(?:mas|complete))?\.md(#.*)?$/);
  if (!m) return null;
  if (m[1] === "01-index") return `/help${m[2] ?? ""}`;
  const t = loadHelp().topics.find((x) => x.base === m[1]);
  if (!t) throw new Error(`A help topic links to ${target}, which doesn't exist.`);
  return `/help/${t.slug}${m[2] ?? ""}`;
}
