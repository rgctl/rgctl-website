# Localized content

English documents are generated into `content/docs/` by `scripts/copy-docs.mjs`. **Do not put translations in `content/docs/`** — that tree is deleted and rebuilt.

For each translated locale, add:

```text
content/i18n/<code>/docs/guides/<slug>.md
content/i18n/<code>/docs/design/<slug>.md
content/i18n/<code>/pages/<page>.json   # optional structured page copy
content/i18n/<code>/assets.json         # translation/caption status
```

Use the same relative paths as the English docs so a locale-aware loader can overlay English with the translation and enforce a fallback policy.

English remains the canonical source at `/`. Localized docs are published only when the page is marked complete.

## Video and captions

English video masters stay in `docs/videos/`. Do not duplicate MP4s per locale.

For a translated locale, add sidecars under:

```text
content/i18n/<code>/videos/
  captions/<slug>.vtt
  transcripts/<slug>.json
  scripts/<slug>.md
  voiceover/<slug>.md
```

Deployed caption files use `public/media/captions/<slug>/<code>.vtt`. Localized posters/OG images go in `public/i18n/<code>/`. Keep commands, flags, paths, and technical terms in English.
