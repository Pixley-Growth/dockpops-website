// The site's languages: English at "/", the others at "/<path>" (the App Store's six).

// `ai`: whether the page promotes the AI features. Not in Chinese: Apple Intelligence isn't
// offered in mainland China, and the zh-Hans App Store listing leaves them out (owner, 2026-10-06).
// `hreflang`: the code search engines get. Google doesn't support "es-419", so the one Spanish page
// is "es" there (Spain and Latin America); its `<html lang>` stays es-419.
// `ogLocale`: Open Graph's language_TERRITORY form.
export const LOCALES = [
  { path: "", lang: "en", hreflang: "en", ogLocale: "en_US", name: "English", ai: true },
  { path: "de", lang: "de", hreflang: "de", ogLocale: "de_DE", name: "Deutsch", ai: true },
  { path: "es", lang: "es-419", hreflang: "es", ogLocale: "es_LA", name: "Español", ai: true },
  { path: "fr", lang: "fr", hreflang: "fr", ogLocale: "fr_FR", name: "Français", ai: true },
  { path: "ja", lang: "ja", hreflang: "ja", ogLocale: "ja_JP", name: "日本語", ai: true },
  { path: "zh-hans", lang: "zh-Hans", hreflang: "zh-Hans", ogLocale: "zh_CN", name: "简体中文", ai: false },
] as const;

export type Locale = (typeof LOCALES)[number];

/** A language's home page URL. */
export const homeHref = (locale: Locale) => (locale.path ? `/${locale.path}` : "/");

/** The locale a dictionary is for (by its `lang`). */
export const localeOf = (lang: string): Locale => LOCALES.find((l) => l.lang === lang) ?? LOCALES[0];

/** hreflang alternates: every language's home page, English as the default. */
export const languageAlternates: Record<string, string> = Object.fromEntries([
  ...LOCALES.map((l) => [l.hreflang, homeHref(l)]),
  ["x-default", "/"],
]);
