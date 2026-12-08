# Shared media

Language-neutral media lives here.

```text
public/media/
  videos/              generated/deployed video masters or derivatives (build output)
  posters/             shared poster/thumbnail masters
  captions/<slug>/     language sidecars: en.vtt, es.vtt, …
```

- Do not duplicate large MP4 files per locale.
- Put locale-specific images and social cards in `public/i18n/<code>/`.
- Keep brand assets in `public/brand/`.
- Captions must preserve command names, flags, paths, and technical terms.
