# Adding a new language to rgctl.io

This is the end-to-end guide for adding a website locale. It covers UI strings, docs, media, routes, SEO, and the PR checks.

The site currently ships **English only**. English is the canonical, unprefixed locale (`/`, `/docs/...`). Translated locales use a prefix (`/es/`, `/de/`, `/pt-br/`).

> **Scope note:** adding a language is not a single JSON file. It requires a fluent reviewer, translated page copy, localized docs, and localized media sidecars. Do not publish a machine-translated shell with English body copy.

## 0. Before you start

Open an issue or discussion and confirm:

- [ ] the locale code and BCP 47 tag (`es`, `pt-BR`, `zh-CN`, …)
- [ ] the URL segment (lowercase, no collision with `docs`, `questions`, `demo`, `install`, `security`, `projects`, `agents`)
- [ ] a fluent reviewer who can approve UI and technical wording
- [ ] the first pages: home, nav/footer, install, questions hub, two or three question pages
- [ ] who owns the localized docs and review
- [ ] whether captions, voiceover, or localized posters are in scope

Do **not** start by copying the whole English site into a new language. Start with a complete, reviewed pilot.

## 1. Choose the URL and direction

Add the locale to [`src/i18n/config.ts`](src/i18n/config.ts) with `published: false` until the pilot is ready:

```ts
export const locales = [
  // existing English entry
  {
    code: "en",
    urlSegment: "",
    label: "English",
    nativeLabel: "English",
    direction: "ltr",
    published: true,
  },
  {
    code: "es",
    urlSegment: "es",
    label: "Spanish",
    nativeLabel: "Español",
    direction: "ltr",
    published: false,
    fallback: "en",
  },
] as const satisfies readonly LocaleConfig[];
```

Rules:

- `code` is the canonical BCP 47 tag used for `lang`/`hreflang`.
- `urlSegment` is lowercase and is what appears in the URL.
- `direction` is `ltr` or `rtl`.
- `published: false` keeps the locale out of static generation until it is complete.
- Do not use `/en/`. English stays unprefixed.

If the language is RTL, audit spacing, icons, tables, and code blocks. Code and commands must remain LTR.

## 2. Create the message catalog

Copy the English catalog:

```bash
cp src/i18n/messages/en.json src/i18n/messages/es.json
```

Translate the values, **not the keys**:

```json
{
  "nav": {
    "primary": {
      "guides": "Guías"
    }
  }
}
```

Keep unchanged:

- product name `rgctl`
- CLI commands and flags
- file paths
- code identifiers
- URLs

Then run:

```bash
pnpm check:i18n
```

The check fails on missing keys, extra keys, and empty values. Fix every failure before continuing.

## 3. Make the request config locale-aware

Today [`src/i18n/request.ts`](src/i18n/request.ts) is intentionally English-only. When the first translated locale is ready, load the requested locale with an English fallback:

```ts
import { getRequestConfig } from "next-intl/server";
import { defaultLocale } from "./config";
import en from "./messages/en.json";
import es from "./messages/es.json";

const catalogs = { en, es } as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale =
    requested && requested in catalogs
      ? (requested as keyof typeof catalogs)
      : defaultLocale;

  return {
    locale,
    messages: catalogs[locale],
    timeZone: "Europe/Berlin",
  };
});
```

Only add a catalog after `pnpm check:i18n` passes.

## 4. Add localized routes

The English routes stay where they are. Add thin locale route shells that call the same page views.

Recommended structure:

```text
src/app/
  (en)/                     existing English routes
  [locale]/
    layout.tsx              locale validation + provider
    page.tsx
    questions/
      page.tsx
      [slug]/page.tsx
    docs/
      [...slug]/page.tsx
    ...
```

### Locale layout

```tsx
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales
    .filter((locale) => locale !== routing.defaultLocale)
    .map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
```

### Page wrapper

```tsx
import { setRequestLocale } from "next-intl/server";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Prefer a shared view extracted from the English route over copy-pasting
  // the whole page. Pass locale/messages/content into that view.
  return <HomeView />;
}
```

If a page is not translated yet, **do not publish the route**. A route that silently renders English is not a translation.

## 5. Add localized documents

English docs are generated into `content/docs/` and wiped by `scripts/copy-docs.mjs`. Never put translations there.

Add translated docs under:

```text
content/i18n/es/docs/guides/<slug>.md
content/i18n/es/docs/design/<slug>.md
content/i18n/es/pages/<page>.json       optional structured page copy
content/i18n/es/assets.json             translation/caption status
```

Use the same relative paths as English so a locale-aware loader can overlay them.

Do not publish a docs page until its content and technical review are complete. If English fallback is allowed, mark it clearly and keep it out of localized `hreflang` and sitemap entries.

## 6. Add localized assets

Only localize assets whose pixels or text actually change.

```text
public/i18n/es/og/          localized social cards
public/i18n/es/images/      localized screenshots/illustrations
public/media/captions/<slug>/es.vtt
content/i18n/es/videos/captions/<slug>.vtt
content/i18n/es/videos/transcripts/<slug>.json
content/i18n/es/videos/scripts/<slug>.md
content/i18n/es/videos/voiceover/<slug>.md
```

Media rules:

- Keep one English video master; do not duplicate MP4s per locale by default.
- Translate captions/transcripts/scripts first.
- A localized voiceover is a separate reviewed track.
- Do not fake a localized dashboard UI. If the product UI is English, say so.
- Keep commands, flags, paths, and technical terms in English.
- Use `public/media/captions/<slug>/<locale>.vtt` for deployed captions.

## 7. Add the language switcher

Only show published locales. Use next-intl navigation helpers from [`src/i18n/routing.ts`](src/i18n/routing.ts):

```tsx
import { Link, usePathname } from "@/i18n/routing";
```

The switcher should map the current path to the same path in the target locale, or to the locale home when that page is not translated. Never redirect automatically based on browser language.

## 8. Add SEO and discovery

For each published locale:

- self-canonical URL
- `hreflang` for every published locale plus `x-default` (English)
- localized `<title>`, description, OG image, and JSON-LD `inLanguage`
- localized sitemap entries only for published pages
- `llms-<locale>.txt` or a localized section in `llms.txt`
- language switcher links with accessible labels

Do not list partial or fallback pages as translations.

## 9. Validate

Run:

```bash
pnpm check:i18n
pnpm lint
pnpm build
```

Then inspect:

```bash
ls out/es/
```

Check:

- [ ] `/es/` renders without missing-message fallbacks
- [ ] nav/footer are translated
- [ ] language switcher round-trips paths
- [ ] localized docs resolve; no English body masquerading as Spanish
- [ ] captions/OG assets return 200
- [ ] canonical + `hreflang` are correct
- [ ] sitemap contains only published localized pages
- [ ] no `/en/` links

## 10. PR checklist

- [ ] locale added to `config.ts` with `published: true`
- [ ] catalog complete (`pnpm check:i18n`)
- [ ] `request.ts` loads the catalog
- [ ] locale route shells compile
- [ ] pilot pages translated and reviewed
- [ ] localized docs/assets/captions added
- [ ] language switcher and `hreflang` work
- [ ] `pnpm lint` and `pnpm build` pass
- [ ] fluent reviewer approved the wording

## Related

- [Website i18n architecture](src/i18n/README.md)
- [Localized content layout](content/i18n/README.md)
- [Localized public assets](public/i18n/README.md)
- [Shared media and captions](public/media/README.md)
- [i18n evaluation and directory rationale](docs/growth/i18n-framework-evaluation.md)
