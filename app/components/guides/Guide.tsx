import Link from "next/link";
import type { ReactNode } from "react";
import Downloads from "../Downloads";
import { en } from "../../i18n/en";

/* The shell and building blocks every guide shares (English only for now): the privacy page's
   look (black page, white type, one readable column), a download box, and the page's JSON-LD.
   A guide's words live in its own page file; this file holds no copy beyond the nav. */

const SITE = "https://dockpops.com";

export type FaqItem = { q: string; a: string };

export function Guide({
  path,
  title,
  description,
  updated,
  updatedISO,
  appliesTo,
  faq,
  children,
}: {
  /** The page's path, e.g. "/guides/launchpad-on-mac". */
  path: string;
  /** The H1, also the Article headline. */
  title: string;
  description: string;
  /** "December 2026", shown under the title. */
  updated: string;
  /** "2026-12-29", for the structured data. */
  updatedISO: string;
  /** "for macOS 27 Golden Gate", shown after the date. */
  appliesTo: string;
  /** The Questions section, rendered at the end and mirrored as FAQPage data. */
  faq: FaqItem[];
  children: ReactNode;
}) {
  const url = `${SITE}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: title,
        description,
        url,
        inLanguage: "en",
        dateModified: updatedISO,
        image: `${SITE}/og/en.png`,
        author: { "@type": "Organization", name: "DockPops", url: SITE },
        publisher: { "@type": "Organization", name: "DockPops", url: SITE },
        about: { "@type": "SoftwareApplication", name: "macOS" },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DockPops", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <Shell>
      <script
        type="application/ld+json"
        // JSON.stringify can't produce "</script>" from these strings, but escape "<" anyway.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
        <article>
          <h1 className="text-4xl font-bold leading-tight mb-3">{title}</h1>
          <p className="text-white/40 text-sm mb-10">
            Updated <time dateTime={updatedISO}>{updated}</time> · {appliesTo}
          </p>
          <div className="space-y-4 text-white/75 leading-relaxed text-[17px]">{children}</div>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold text-white mb-4">Questions</h2>
            <dl className="space-y-6">
              {faq.map(({ q, a }) => (
                <div key={q}>
                  <dt className="font-semibold text-white/90">{q}</dt>
                  <dd className="mt-1.5 text-white/70 leading-relaxed">{a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
    </Shell>
  );
}

/** The page around a guide or the guides list: the privacy page's menu bar and one column. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-[#f5f5f7]">
      {/* Menu bar (matches the privacy page) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-10 flex items-center justify-between text-[13px]">
          <Link href="/" className="text-white font-bold text-sm tracking-tight">DockPops</Link>
          <span className="flex gap-5">
            <Link href="/guides" className="text-white/50 hover:text-white/80 transition-colors">Guides</Link>
            <Link href="/" className="text-white/50 hover:text-white/80 transition-colors">← Back to home</Link>
          </span>
        </div>
      </nav>
      <main className="max-w-2xl mx-auto px-6 pt-24 pb-24">{children}</main>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold text-white pt-8 scroll-mt-16">
      {children}
    </h2>
  );
}

export function H3({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="text-lg font-semibold text-white/90 pt-4 scroll-mt-16">
      {children}
    </h3>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="list-decimal pl-6 space-y-2 marker:text-white/40">{children}</ol>;
}

export function Bullets({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 marker:text-white/40">{children}</ul>;
}

/** Bold UI names and emphasis. */
export function B({ children }: { children: ReactNode }) {
  return <strong className="text-white/90 font-semibold">{children}</strong>;
}

export function Warning({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="rounded-xl border border-amber-300/30 bg-amber-300/[0.07] px-5 py-4">
      <p className="font-semibold text-amber-100">{title}</p>
      <div className="mt-1.5 text-white/75">{children}</div>
    </aside>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-[13px] leading-relaxed text-white/85">
      <code>{children}</code>
    </pre>
  );
}

export function InlineCode({ children }: { children: string }) {
  return <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-white/85">{children}</code>;
}

export function Table({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-left text-[15px]">
        <thead className="bg-white/[0.06] text-white/90">
          <tr>
            <th className="px-4 py-2.5 font-semibold">{head[0]}</th>
            <th className="px-4 py-2.5 font-semibold">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], i) => (
            <tr key={i} className="border-t border-white/10 align-top">
              <td className="px-4 py-2.5">{a}</td>
              <td className="px-4 py-2.5">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The free-and-Premium summary and both download buttons, as on the home page. */
export function GetDockPops({ location }: { location: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
      <p>
        DockPops is free for 2 Pops of up to 6 apps each. Premium is a one-time purchase ($4.99 in
        the US, no subscription) and raises that to 100 Pops of 25 items, with themes, files and
        folders, keyboard shortcuts and Open All.
      </p>
      <div className="mt-4">
        <Downloads t={en} location={location} />
      </div>
    </div>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-[#6cb2ff] underline underline-offset-2 hover:text-white">
      {children}
    </Link>
  );
}
