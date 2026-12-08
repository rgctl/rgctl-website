import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import { defaultLocale, locales } from "./config";

/**
 * Keep English unprefixed and add translated locales as prefixes when a
 * translation is published. The App Router needs locale route shells before
 * this can generate non-English pages; see src/i18n/README.md.
 */
export const routing = defineRouting({
  locales: locales
    .filter((locale) => locale.published)
    .map((locale) => locale.code),
  defaultLocale,
  localePrefix: "as-needed",
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
