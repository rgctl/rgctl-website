import { defaultLocale, type Locale } from "./config";

const localeTags: Record<string, string> = {
  en: "en-US",
};

function tagFor(locale: Locale): string {
  return localeTags[locale] ?? locale;
}

export function formatNumber(value: number, locale: Locale = defaultLocale): string {
  return new Intl.NumberFormat(tagFor(locale)).format(value);
}

export function formatDate(
  value: Date | number,
  locale: Locale = defaultLocale,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
): string {
  return new Intl.DateTimeFormat(tagFor(locale), options).format(value);
}

export function formatPlural(
  value: number,
  locale: Locale,
  one: string,
  other: string,
): string {
  return new Intl.PluralRules(tagFor(locale)).select(value) === "one" ? one : other;
}
