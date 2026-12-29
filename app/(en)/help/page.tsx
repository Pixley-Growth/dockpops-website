import type { Metadata } from "next";
import HelpShell, { JsonLd } from "../../components/help/HelpShell";
import Markdown from "../../components/help/Markdown";
import { loadHelp } from "../../components/help/topics";
import { en } from "../../i18n/en";

/* The help's front page: the app's help index (docs/help/01-index.md), as a page. English only. */

const SITE = "https://dockpops.com";
const { index } = loadHelp();
const TITLE = `${index.title}: how to use every feature`;

export const metadata: Metadata = {
  title: TITLE,
  description: index.description,
  alternates: { canonical: "/help" },
  openGraph: {
    type: "website",
    siteName: "DockPops",
    locale: "en_US",
    title: TITLE,
    description: index.description,
    url: "/help",
    images: [{ url: "/og/en.png", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: index.description, images: ["/og/en.png"] },
};

export default function HelpIndex() {
  return (
    <HelpShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "DockPops", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: index.title, item: `${SITE}/help` },
          ],
        }}
      />
      <h1 className="text-4xl font-bold leading-tight mb-8">{index.title}</h1>
      <Markdown md={index.body} />
      <p className="mt-14 pt-8 border-t border-white/10 text-white/60">
        <strong className="text-white/85">Can&apos;t find what you&apos;re looking for?</strong> Write to{" "}
        <a className="text-[#b9a3ff] underline underline-offset-2 hover:text-white" href={`mailto:${en.support.email}`}>
          {en.support.email}
        </a>
        .
      </p>
    </HelpShell>
  );
}
