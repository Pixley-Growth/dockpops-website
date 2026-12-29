import type { Dict } from "../i18n/en";
import { homeHref, localeOf } from "../i18n/locales";
import { PREMIUM_CHECKOUT_URL, PREMIUM_PRICE } from "../config";

const SITE = "https://dockpops.com";
const APP_STORE = "https://apps.apple.com/app/dockpops/id6759999009";

/** The publisher in the structured data (owner, 2026-12-29): Applacat, the name the App Store shows
 *  as seller, a DBA of Pixley Growth LLC, the legal name the footer's copyright line uses. */
export const PUBLISHER = "Applacat";
export const PUBLISHER_LEGAL_NAME = "Pixley Growth LLC";

/**
 * The page's entities for search and answer engines: the site, its publisher and the app, as one
 * JSON-LD graph built from the dictionary so it always says what the page says. Only the English
 * page shows Premium's price (PREMIUM_PRICE, US dollars), so only it carries that Offer; the App
 * Store sets other countries' prices. No ratings: DockPops has none to show.
 */
export default function StructuredData({ t }: { t: Dict }) {
  const url = `${SITE}${homeHref(localeOf(t.lang)) === "/" ? "/" : homeHref(localeOf(t.lang))}`;
  const premium = t.lang === "en" && PREMIUM_PRICE ? PREMIUM_PRICE.replace(/[^0-9.]/g, "") : null;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "DockPops",
        inLanguage: t.lang,
        publisher: { "@id": `${SITE}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#org`,
        name: PUBLISHER,
        legalName: PUBLISHER_LEGAL_NAME,
        url: `${SITE}/`,
        logo: `${SITE}/icon.png`,
        email: "dockpops@pixleygrowth.com",
        sameAs: [APP_STORE, "https://github.com/Pixley-Growth/dockpops-releases"],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/#app`,
        name: "DockPops",
        url,
        description: t.meta.description,
        inLanguage: t.lang,
        operatingSystem: "macOS 14.0 or later",
        applicationCategory: "DesktopEnhancementApplication",
        image: `${SITE}/og/${localeOf(t.lang).path || "en"}.png`,
        downloadUrl: APP_STORE,
        publisher: { "@id": `${SITE}/#org` },
        featureList: [...t.pricing.freeItems, ...t.pricing.premiumItems],
        offers: [
          { "@type": "Offer", name: "DockPops", price: "0", priceCurrency: "USD", url: APP_STORE },
          ...(premium
            ? [
                {
                  "@type": "Offer",
                  name: "DockPops Premium",
                  description: t.pricing.premiumLine,
                  price: premium,
                  priceCurrency: "USD",
                  url: PREMIUM_CHECKOUT_URL,
                },
              ]
            : []),
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
