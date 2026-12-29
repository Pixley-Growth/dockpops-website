import type { Metadata, Viewport } from "next";
import type { Dict } from "./en";
import { LOCALES, homeHref, languageAlternates, localeOf } from "./locales";

/** What every root layout shares: the absolute base for social images, and the theme color. */
export const siteMetadata: Metadata = {
  // Absolute base so OpenGraph/Twitter images (e.g. "/og-6.png") resolve to
  // real URLs in social/iMessage cards instead of localhost.
  metadataBase: new URL("https://dockpops.com"),
};
export const siteViewport: Viewport = { themeColor: "#5b2bc4" };

/** A home page's metadata in its language: title, description, canonical, hreflang, cards. */
export function homeMetadata(t: Dict): Metadata {
  const locale = localeOf(t.lang);
  const url = homeHref(locale);
  // Each language's own card (public/og/, made by tools/make-og-cards.py from its hero).
  const card = `/og/${locale.path || "en"}.png`;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: url, languages: languageAlternates },
    openGraph: {
      type: "website",
      siteName: "DockPops",
      locale: locale.ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => l.ogLocale),
      title: t.meta.title,
      description: t.meta.description,
      url,
      images: [{ url: card, width: 1280, height: 720, alt: t.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [card],
    },
  };
}
