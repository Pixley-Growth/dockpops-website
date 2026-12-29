import type { MetadataRoute } from "next";
import { LOCALES, homeHref, languageAlternates } from "./i18n/locales";
import { loadHelp } from "./components/help/topics";

const SITE = "https://dockpops.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Each language's home page (with its hreflang siblings), the help (English), then the privacy policy.
  // /connected redirects to /. No lastModified: it was the build time on every deploy, which
  // search engines learn to ignore.
  const languages = Object.fromEntries(
    Object.entries(languageAlternates).map(([lang, path]) => [lang, `${SITE}${path === "/" ? "/" : path}`]),
  );
  return [
    ...LOCALES.map((l) => ({
      url: `${SITE}${homeHref(l)}`,
      changeFrequency: "monthly" as const,
      priority: l.path ? 0.8 : 1,
      alternates: { languages },
    })),
    { url: `${SITE}/help`, changeFrequency: "monthly" as const, priority: 0.6 },
    ...loadHelp().topics.map(({ slug }) => ({
      url: `${SITE}/help/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${SITE}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
