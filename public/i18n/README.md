# Localized public assets

Use this directory only for assets whose **pixels or text change by locale**:

```text
public/i18n/<code>/images/   localized screenshots/illustrations
public/i18n/<code>/og/       localized social cards
```

Keep locale-neutral assets in `public/brand/`.
Keep shared media in `public/media/`; captions are locale sidecars.

Do not fake a localized dashboard UI. If the product UI remains English, say so in the caption/description.
