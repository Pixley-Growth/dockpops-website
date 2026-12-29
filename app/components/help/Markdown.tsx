import Link from "next/link";
import type { ReactNode } from "react";
import { hrefForHelpFile, plain } from "./topics";

/* The markdown the help topics use, rendered to the guides' look: headings (##, ###), paragraphs,
   bulleted and numbered lists (nested by indenting), tables, a rule, and inline **bold**,
   *italic*, `code` and [links](…). That's all docs/help uses; anything else would show as text, so
   a new kind of markdown there needs a line here. No markdown library: the site has no dependency
   for it, and this subset is small. */

export const headingId = (text: string) =>
  plain(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// ── Inline ─────────────────────────────────────────────────────────────────────────────────

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function inline(text: string, key = "i"): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const k = `${key}-${i}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return <strong key={k} className="text-white/90 font-semibold">{inline(part.slice(2, -2), k)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
      return <code key={k} className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-white/85">{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, target] = link;
      const help = /^\d\d-[^/]*\.md(#.*)?$/.test(target) ? hrefForHelpFile(target) : null;
      const cls = "text-[#b9a3ff] underline underline-offset-2 hover:text-white";
      if (help) return <Link key={k} href={help} className={cls}>{inline(label, k)}</Link>;
      return <a key={k} href={target} className={cls}>{inline(label, k)}</a>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={k}>{inline(part.slice(1, -1), k)}</em>;
    return part;
  });
}

// ── Blocks ─────────────────────────────────────────────────────────────────────────────────

const BULLET = /^- (.*)$/;
const NUMBER = /^\d+\. (.*)$/;
const indentOf = (line: string) => line.match(/^ */)![0].length;

/** A list starting at lines[i]: each item is its first line plus the indented lines under it. */
function list(lines: string[], i: number, key: string): [ReactNode, number] {
  const ordered = NUMBER.test(lines[i]);
  const marker = ordered ? NUMBER : BULLET;
  const items: string[][] = [];
  while (i < lines.length) {
    const line = lines[i];
    const m = line.match(marker);
    if (m) items.push([m[1]]);
    else if (line.trim() === "" && i + 1 < lines.length && (indentOf(lines[i + 1]) > 0 || marker.test(lines[i + 1])))
      items[items.length - 1].push("");
    else if (indentOf(line) > 0 && items.length) items[items.length - 1].push(line);
    else break;
    i++;
  }
  const children = items.map((item, n) => {
    const [first, ...rest] = item;
    const pad = Math.min(...rest.filter((l) => l.trim()).map(indentOf), Infinity);
    const sub = rest.map((l) => l.slice(Number.isFinite(pad) ? pad : 0));
    const k = `${key}-${n}`;
    return (
      <li key={k} className="pl-1">
        {inline(first, k)}
        {sub.some((l) => l.trim()) ? <div className="mt-2 space-y-2">{blocks(sub.join("\n"), k)}</div> : null}
      </li>
    );
  });
  const cls = `${ordered ? "list-decimal" : "list-disc"} pl-6 space-y-2 marker:text-white/40`;
  return [ordered ? <ol key={key} className={cls}>{children}</ol> : <ul key={key} className={cls}>{children}</ul>, i];
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

function table(rows: string[], key: string) {
  const [head, , ...body] = rows;
  return (
    <div key={key} className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-left text-[15px]">
        <thead className="bg-white/[0.06] text-white/90">
          <tr>{cells(head).map((c, n) => <th key={n} className="px-4 py-2.5 font-semibold">{inline(c, `${key}-h${n}`)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, n) => (
            <tr key={n} className="border-t border-white/10 align-top">
              {cells(r).map((c, m) => <td key={m} className="px-4 py-2.5">{inline(c, `${key}-${n}-${m}`)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function blocks(md: string, key = "b"): ReactNode[] {
  const lines = md.replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const k = `${key}-${out.length}`;
    if (!line.trim()) {
      i++;
    } else if (/^### /.test(line)) {
      const text = line.slice(4).trim();
      out.push(<h3 key={k} id={headingId(text)} className="text-lg font-semibold text-white/90 pt-4 scroll-mt-16">{inline(text, k)}</h3>);
      i++;
    } else if (/^## /.test(line)) {
      const text = line.slice(3).trim();
      out.push(<h2 key={k} id={headingId(text)} className="text-2xl font-semibold text-white pt-8 scroll-mt-16">{inline(text, k)}</h2>);
      i++;
    } else if (/^---+\s*$/.test(line)) {
      out.push(<hr key={k} className="border-white/10 my-8" />);
      i++;
    } else if (BULLET.test(line) || NUMBER.test(line)) {
      const [node, next] = list(lines, i, k);
      out.push(node);
      i = next;
    } else if (line.trim().startsWith("|") && lines[i + 1]?.trim().match(/^\|[\s|:-]+\|$/)) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
      out.push(table(rows, k));
    } else {
      const para: string[] = [lines[i++].trim()];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{2,3} |---+\s*$|- |\d+\. |\|)/.test(lines[i])
      )
        para.push(lines[i++].trim());
      out.push(<p key={k}>{inline(para.join(" "), k)}</p>);
    }
  }
  return out;
}

export default function Markdown({ md }: { md: string }) {
  return <div className="space-y-4 text-white/75 leading-relaxed text-[17px]">{blocks(md)}</div>;
}
