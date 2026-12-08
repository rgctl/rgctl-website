# Captions

Store reviewed subtitle tracks here, keyed by media slug and locale:

```text
public/media/captions/<slug>/en.vtt
public/media/captions/<slug>/es.vtt
```

- Keep command names, flags, file paths, and technical terms in English.
- Preserve cue timing from the English master.
- Do not duplicate large MP4 files per locale; use one master plus subtitle tracks.
