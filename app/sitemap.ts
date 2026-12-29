import type { MetadataRoute } from "next";
import { LOCALES, homeHref, languageAlternates } from "./i18n/locales";
import { GUIDES } from "./components/guides/list";

const SITE = "https://dockpops.com";


export default function sitemap(): MetadataRoute.Sitemap {
  // Each language's home page (with its hreflang siblings), the guides, then the privacy policy.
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
    { url: `${SITE}/guides`, changeFrequency: "monthly" as const, priority: 0.6 },
    ...GUIDES.map(({ path }) => ({
      url: `${SITE}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
