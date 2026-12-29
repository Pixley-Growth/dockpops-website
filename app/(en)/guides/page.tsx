import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "../../components/guides/Guide";
import { GUIDES } from "../../components/guides/list";

const DESCRIPTION = "Guides to the Mac Dock and Launchpad, from the makers of DockPops.";

export const metadata: Metadata = {
  title: "Mac Dock Guides — DockPops",
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    siteName: "DockPops",
    locale: "en_US",
    title: "Mac Dock Guides — DockPops",
    description: DESCRIPTION,
    url: "/guides",
    images: [{ url: "/og/en.png", width: 1280, height: 720 }],
  },
};

export default function GuidesPage() {
  return (
    <Shell>
      <h1 className="text-4xl font-bold mb-3">Guides</h1>
      <p className="text-lg text-white/70 mb-10">{DESCRIPTION}</p>
      <ul className="space-y-4">
        {GUIDES.map((g) => (
          <li key={g.path}>
            <Link
              href={g.path}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 transition-colors hover:bg-white/[0.08]"
            >
              <span className="block text-xl font-semibold text-white">{g.title}</span>
              <span className="mt-1.5 block text-white/65">{g.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
