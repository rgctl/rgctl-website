/**
 * Locale registry.
 *
 * English is the canonical, unprefixed site locale. Add a new locale here only
 * after a fluent reviewer and the required content/assets exist; then add the
 * matching messages file and localized content under content/i18n/<locale>.
 */
export type Direction = "ltr" | "rtl";

export type LocaleConfig = {
  /** BCP 47 language tag used in <html lang>, hreflang, and metadata. */
  code: string;
  /** Lowercase URL segment. Never use a value that collides with a route. */
  urlSegment: string;
  /** English name shown in the language switcher. */
  label: string;
  /** Native-language name shown in the language switcher. */
  nativeLabel: string;
  direction: Direction;
  /** Whether the locale is published and should generate routes. */
  published: boolean;
  /** BCP 47 tag for a fallback language when a translation is incomplete. */
  fallback?: string;
};

export const locales = [
  {
    code: "en",
    urlSegment: "",
    label: "English",
    nativeLabel: "English",
    direction: "ltr",
    published: true,
  },
] as const satisfies readonly LocaleConfig[];

export type Locale = (typeof locales)[number]["code"];
export type PublishedLocale = Locale;

export const defaultLocale: Locale = "en";
export const publishedLocales = locales.filter(
  (locale): locale is (typeof locales)[number] & { published: true } =>
    locale.published,
);

export function getLocaleConfig(code: string): LocaleConfig | undefined {
  return locales.find((locale) => locale.code === code);
}

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale.code === value);
}

export function getUrlSegment(code: Locale): string {
  return locales.find((locale) => locale.code === code)?.urlSegment ?? "";
}
