# Website internationalization framework evaluation

**Date:** 2026-12-08  
**Scope:** Current Next.js static-export site, content pipeline, public assets, video/caption storage, routing, SEO, and community-translation workflow.

## Status

**Implemented:** the site now uses **next-intl** for message loading and translation APIs, with English as the only active catalog. Locale URL routing remains deferred because the site is a static export and English stays unprefixed.

**Still deferred:** non-English route shells, a language switcher, localized sitemap/hreflang, and localized docs/assets. The structure below is the target for those steps.

## Recommendation in one paragraph

Use **next-intl for messages** now, but keep locale routing explicit and incremental:

- locale registry in `src/i18n/`
- JSON message catalogs per locale
- English remains unprefixed at `/`
- translations live under `/<locale>/...`
- localized documents and assets live in separate, clearly named trees
- no browser auto-redirect
- no localized content written into the generated `content/docs/` tree
- English video/audio masters are shared; localized captions and optional voiceovers are sidecars

This gets the translation API and ICU support without forcing all routes through `[locale]` before a second language exists.

## Current structure and why it is confusing

| Area | Current location | Problem |
|---|---|---|
| Routes | `src/app/**` | English strings are inline in page/components; no locale boundary |
| English guides | `docs/guides/**` | Website-owned source, but only English |
| Product docs | copied at build into `content/docs/` | The tree is generated and deleted/recreated by `copy-docs` |
| Design docs | product `docs/design/` plus some website snapshots | Mixed source of truth |
| Generated demos | `public/media/videos/` | Ignored by git and recreated at build |
| Brand/static assets | `public/brand/`, `public/og/` | No locale namespace |
| Video masters | `docs/videos/**` | Large, English-only, mixed with scripts/recordings |
| Social/video derivatives | `docs/videos/.../socials/` | Locale-neutral filenames |
| Sitemap / LLMS | one English `sitemap.xml` and `public/llms.txt` | No localized discovery surface |

The largest trap is `content/docs/`: **it is generated and wiped**. Localized guides must never be placed there unless the copy pipeline is redesigned.

## URL strategy

### Recommended: English unprefixed + translated prefixes

```text
/                         English home (x-default)
/questions/               English
/es/                      Spanish home
/es/questions/            Spanish
/de/docs/guides/...       German
```

Why:

- preserves the existing canonical English URLs
- avoids a server redirect from `/` to `/en/`, which static hosting cannot do cleanly
- keeps existing search/LLM links stable
- language switcher is explicit
- no browser-language auto-redirect

Rules:

- `x-default` → English URL
- `hreflang` for every published locale and English
- each locale URL is self-canonical
- only publish a localized page when its required content is complete
- URL locale IDs use lowercase path segments (`pt-br`, `zh-cn`); canonical BCP 47 tags (`pt-BR`, `zh-CN`) live in config
- reserve locale IDs against existing top-level routes (`docs`, `questions`, `demo`, `install`, `security`)

### Not recommended

- `/en/` for everything: requires a root redirect, which static GitHub Pages cannot express cleanly.
- Browser-language redirect: breaks shareable URLs and crawlability.
- Locale query parameters (`?lang=es`): poor canonicalization and duplicate content.
- Duplicating every page’s JSX under `app/[locale]`: high drift risk.

## Framework options

| Option | Strengths | Costs | Verdict |
|---|---|---|---|
| **Typed first-party layer + `Intl`** | Tiny, no runtime dependency, explicit, easy static export | You own message loading and pluralization helpers | Removed; replaced by next-intl |
| [`next-intl`](https://next-intl.dev/) | Mature App Router integration, ICU messages, locale routing helpers, static rendering support | Another dependency; route wrappers; learning curve | **Adopted for messages; locale routing deferred** |
| `react-intl` / FormatJS | Strong message formatting and ICU | Formatting only; still need routing/content loader | Possible if rich formatting grows |
| `next-i18next` | Familiar Pages Router model | Not the right fit for current App Router static export | Avoid |

**Current API:**

```tsx
// client
const t = useTranslations("nav");
t("primary.guides");

// server
const t = await getTranslations("nav");
```

Use next-intl formatters for pluralization, numbers, dates, and relative time as page copy moves into catalogs.

## Proposed directory structure

```text
src/
  i18n/
    config.ts                 # locales, labels, direction, status
    routing.ts                # localizedPath, stripLocale, resolveLocale
    messages/
      en.json                 # UI strings: nav, footer, CTAs, metadata
      es.json
      de.json
    load-messages.ts          # typed loader + completeness checks
    format.ts                 # Intl wrappers

  views/                      # shared page bodies, locale-agnostic
    home.tsx
    questions.tsx
    demo.tsx
    docs-page.tsx

  app/
    (en)/                     # existing English routes
      page.tsx
      questions/...
      docs/...
    [locale]/                 # translated routes, same shared views
      page.tsx
      questions/...
      docs/...
      layout.tsx              # lang/dir, locale validation

content/
  docs/                       # GENERATED English docs; never hand-edit
  i18n/
    es/
      pages/                  # optional structured page copy
      docs/                   # localized markdown overlays
        guides/...
        design/...
      assets.json             # localization status for images/captions
    de/
      ...

docs/
  guides/                     # English guide source (website SSOT)
  design/                     # English design snapshots used by CI
  videos/                     # English masters, scripts, recordings

public/
  brand/                      # locale-neutral logo/icon/poster
  media/                      # generated, language-neutral media
    videos/
    posters/
    captions/
      <slug>/
        en.vtt
        es.vtt
        de.vtt
  i18n/
    es/
      og/                     # localized social cards
      images/                 # localized screenshots/illustrations
    de/
      ...
```

### Why this split

- **`src/i18n/messages`** = UI strings, always complete, compile/build validated.
- **`content/i18n`** = localized documents and page overlays; fallback policy can be explicit.
- **`content/docs`** remains a build artifact for English; never a translation source.
- **`public/media`** = one language-neutral media tree; captions are locale sidecars.
- **`public/i18n/<locale>`** = assets whose pixels/text actually change per locale.
- **`public/brand`** = never duplicated per locale.

## Asset rules

### Video

- Keep one English master per recording.
- Prefer **subtitle tracks** (`<locale>.vtt`/`.srt`) over re-recording.
- A localized voiceover is a separate audio track and requires a reviewed script + fluent speaker.
- Do not duplicate 20+ MP4s per locale.
- Keep masters out of git or in the existing media policy; generated public media stays ignored.
- If YouTube is used, keep an ID map and the same click-to-load privacy boundary.

### GIF / poster / thumbnail

- Shared visual master in `public/media/posters`.
- Localized text overlays in `public/i18n/<locale>/images` if the text is part of the image.
- Do not fake localized UI screenshots; the product UI remains English until it is localized.

### OG / social cards

- Locale-specific OG images under `public/i18n/<locale>/og`.
- Metadata helper picks the locale OG image, or falls back to `public/brand/og-default.png`.
- Localized `alt` text is required.

### Captions

- Store captions by media slug and locale, not by duplicating video directories:
  `public/media/captions/<slug>/<locale>.vtt`
- Validate cue timing against the master.
- Keep commands, file paths, and technical terms in English.

## Content fallback policy

Do not silently mix languages.

- **UI messages:** a missing key is a build error.
- **Localized pages:** publish a route only when the page’s required translation status is `complete`.
- **Docs:** if fallback is allowed, mark the page `lang="en"` inside the localized shell and expose a visible “English source” note; exclude it from localized sitemap/hreflang if it is not actually translated.
- **Assets:** if a localized caption/poster is missing, use the English asset and record the fallback in `assets.json`.

Suggested status file:

```json
{
  "es": {
    "ui": "complete",
    "home": "complete",
    "questions": "partial",
    "guides": "none",
    "captions": ["blast-radius-analysis"]
  }
}
```

## Routing implementation without duplicate JSX

Refactor page bodies into `src/views/*` components that accept `{ locale, messages, content }`.

Then:

- `src/app/(en)/...` remains the English route shell.
- `src/app/[locale]/...` is a thin shell that validates the locale and calls the same view.
- `generateStaticParams` emits only configured, published locales.
- Any missing/invalid locale returns `notFound()`; it must not be treated as a page slug.
- No middleware is needed; static export has no runtime server.

## Build and copy pipeline changes

Current `copy-docs.mjs` deletes `content/docs` and copies English product docs. For i18n:

1. Build English docs into `content/docs` as today.
2. Load localized overlays from `content/i18n/<locale>/docs` **after** the English copy.
3. Never write localized docs into `content/docs` source.
4. Copy localized assets from `public/i18n/<locale>`; do not touch locale-neutral `public/brand`.
5. Generate localized sitemap entries only for published pages.
6. Generate `llms-<locale>.txt` or a locale section in `llms.txt`.
7. Run a validation script:
   - every message key present
   - every locale route builds
   - every asset path exists
   - no English fallback in UI
   - hreflang/canonical symmetry
   - no duplicate canonical URLs

## SEO and AEO

- `hreflang` for every published locale plus `x-default`.
- Self-canonical for each locale.
- Localized `<title>`, description, OG, and JSON-LD `inLanguage`.
- Localized sitemap blocks; do not list partial/fallback pages as translations.
- `llms.txt`: keep one canonical English index and add localized sections or `llms-<locale>.txt` with the same structure.
- Do not machine-translate the entire site at once; search/LLM systems punish thin translated duplicates.

## RTL and locale edge cases

- Add `dir: "rtl"` to config for Arabic/Hebrew/Urdu.
- Audit spacing, icons, code blocks, and table direction.
- Keep code and commands LTR even inside RTL pages.
- Locale code collisions: reserve `docs`, `questions`, `demo`, `install`, `security`, `projects`, `agents`.
- Case-sensitive hosting: use lowercase locale path segments everywhere.

## Migration phases

### Phase 0 — decisions

- Approve URL strategy: English unprefixed, translations prefixed.
- Approve fallback policy: no silent mixed-language pages.
- Approve asset rule: one master, localized captions/posters.

### Phase 1 — foundation

- Add `src/i18n/config.ts`, routing helpers, and English message catalog.
- Refactor nav/footer/hero strings to use keys.
- Add the `[locale]` route shell and shared views.
- Add validation script.

### Phase 2 — first locale pilot

- One community-proposed locale.
- Homepage, nav, footer, install, questions hub, 2–3 question pages.
- One video caption track.
- Language switcher + hreflang + sitemap.

### Phase 3 — docs and assets

- Localized guide overlays.
- Localized OG images and captions.
- `llms-<locale>` or localized llms section.

### Phase 4 — scale

- Add locales only when a fluent reviewer and asset plan exist.
- Enable next-intl locale routing and hreflang when the first translated locale is ready.

## Final suggestion

The cleanest structure is:

- **`src/i18n`** for UI language
- **`content/i18n`** for localized documents
- **`public/media`** for shared media + caption sidecars
- **`public/i18n/<locale>`** for pixel-localized assets
- **English unprefixed, translations prefixed**
- **one shared view layer**, thin locale route shells
- **no generated content edited by hand**

This avoids the two most likely failure modes: localized files being wiped by `copy-docs`, and large media being duplicated per locale.
