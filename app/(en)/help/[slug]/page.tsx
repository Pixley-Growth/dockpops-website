import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuildSwitch from "../../../components/help/BuildSwitch";
import HelpShell, { JsonLd } from "../../../components/help/HelpShell";
import Markdown from "../../../components/help/Markdown";
import { loadHelp } from "../../../components/help/topics";

/* One help topic, from the app's own help (docs/help, copied into content/help/en/). */

const SITE = "https://dockpops.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return loadHelp().topics.map(({ slug }) => ({ slug }));
}

const topicFor = (slug: string) => loadHelp().topics.find((t) => t.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const topic = topicFor((await params).slug);
  if (!topic) return {};
  const title = `${topic.title} — DockPops Help`;
  const path = `/help/${topic.slug}`;
  return {
    title,
    description: topic.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "DockPops",
      locale: "en_US",
      title,
      description: topic.description,
      url: path,
      images: [{ url: "/og/en.png", width: 1280, height: 720 }],
    },
    twitter: { card: "summary_large_image", title, description: topic.description, images: ["/og/en.png"] },
  };
}

export default async function HelpTopic({ params }: { params: Promise<{ slug: string }> }) {
  const topic = topicFor((await params).slug);
  if (!topic) notFound();
  const { index } = loadHelp();
  const url = `${SITE}/help/${topic.slug}`;
  return (
    <HelpShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TechArticle",
              "@id": `${url}#article`,
              headline: topic.title,
              description: topic.description,
              url,
              inLanguage: "en",
              image: `${SITE}/og/en.png`,
              about: { "@id": `${SITE}/#app` },
              publisher: { "@id": `${SITE}/#org` },
              isPartOf: { "@type": "WebPage", url: `${SITE}/help`, name: index.title },
              mainEntityOfPage: url,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "DockPops", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: index.title, item: `${SITE}/help` },
                { "@type": "ListItem", position: 3, name: topic.title, item: url },
              ],
            },
          ],
        }}
      />
      <article>
        <p className="text-sm mb-3">
          <Link href="/help" className="text-white/50 hover:text-white/80">← {index.title}</Link>
        </p>
        <h1 className="text-4xl font-bold leading-tight mb-8">{topic.title}</h1>
        {typeof topic.body === "string" ? (
          <Markdown md={topic.body} />
        ) : (
          <BuildSwitch mas={<Markdown md={topic.body.mas} />} complete={<Markdown md={topic.body.complete} />} />
        )}
      </article>
    </HelpShell>
  );
}
