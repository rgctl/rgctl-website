# Website i18n

The site uses **[next-intl](https://next-intl.dev/)** for message loading and translation APIs.

English is the only published locale today. Locale routing is intentionally not enabled yet because the site is a static export and English URLs are unprefixed.

## Current setup

```text
src/i18n/
  config.ts                  locale registry
  messages/en.json           UI strings
  request.ts                 next-intl request config (English only)
  routing.ts                 next-intl routing/navigation config
  format.ts                  Intl number/date/plural helpers
```

- `next.config.ts` wraps the config with `createNextIntlPlugin`.
- `src/app/layout.tsx` provides `NextIntlClientProvider`.
- Client components use `useTranslations`.
- Server components use `getTranslations` / `getMessages`.
- `pnpm check:i18n` validates catalog key parity and empty values.

## Add a locale

For the complete contributor workflow, see [`i18_new_language.md`](../../i18_new_language.md).


1. Add the locale to `src/i18n/config.ts` with `published: true` only when ready.
2. Copy `messages/en.json` to `messages/<code>.json` and translate all UI strings.
3. Update `request.ts` to resolve that locale's catalog.
4. Add localized documents under `content/i18n/<code>/docs/` using the same relative paths as the English docs.
5. Add localized image/OG assets under `public/i18n/<code>/`.
6. Add localized captions under `public/media/captions/<slug>/<code>.vtt`.
7. Add thin `src/app/[locale]/...` route shells that call the same page views as English. The current English routes stay unprefixed; translated routes use `/<code>/...`.
8. Add `hreflang`, self-canonical, and localized sitemap/LLMS entries.
9. Run `pnpm check:i18n`, `pnpm lint`, and `pnpm build`.

## Locale rules

- English is canonical and **unprefixed**: `/`, `/questions/`, `/docs/...`.
- Translations use a prefix: `/es/`, `/de/`, `/pt-br/`.
- Never use `/en/`; a static host cannot cleanly redirect the canonical root.
- URL segments are lowercase. BCP 47 tags for `hreflang`/`lang` live in `config.ts`.
- No browser auto-redirect. Use a visible language switcher.
- Do not add a locale until a fluent reviewer and the required content/assets exist.

## Content and media

- `content/docs/` is generated English and must never hold translations.
- `content/i18n/<code>/` holds localized docs and video sidecars.
- `public/media/` holds shared media and caption sidecars.
- `public/i18n/<code>/` holds localized images/OG cards.

## Fallback policy

- UI strings: missing key/empty value = build failure.
- Documents: do not publish a localized route unless the page is complete.
- If English fallback is shown, mark it as English and keep it out of localized `hreflang`/sitemap.
- Never silently mix languages in one page.
