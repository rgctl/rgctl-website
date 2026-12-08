# Guide demos (agent walkthroughs)

This directory is the historical Charm VHS source. The current guide videos are the
coding-agent recordings under `docs/videos/agent/`; `scripts/copy-demos.mjs` copies those
into `public/media/videos/` at build time. The old VHS MP4s have been removed.

**Excluded (by design):**

- `cli-command-reference` — taxonomy doc; use the homepage CLI showcase
- `http-server-and-dashboard` — browser UI (Playwright / feature demo, not VHS)

**Fixture:** CoolStore (`example/coolstore` in the product repo), wired via `docs/videos/.work/`.
Markdown guide uses `tests/fixtures/markdown-context`. OSV guide uses `tests/fixtures/osv`.
Kantra guide uses **metasfresh 4.9.8b** (`example/metasfresh-4.9.8b`, symlinked — not rsynced).

---

## Pipeline

1. **Generate** `.tape` + developer-facing `.srt` captions from the scene catalog  
2. **Prep** CoolStore (discover + semantic) and symlink fixtures  
3. **Record** clean video (`*-no-captions.mp4`)  
4. **Burn** timed SRT → `guides/<slug>.mp4` (embedded at the top of each guide page)

```bash
# from rgctl-website root — product repo at ../rbuilder (or RGCTL_REPO)
cargo build --release --bin rgctl --manifest-path ../rbuilder/Cargo.toml

node docs/videos/scripts/gen-guide-tapes.mjs
./docs/videos/scripts/prep-coolstore.sh

# one guide
./docs/videos/scripts/record-guide.sh blast-radius-analysis
./docs/videos/scripts/burn-guide-captions.sh blast-radius-analysis

# all guides
./docs/videos/scripts/record-all-guides.sh
# subset: ONLY=structured-query,semantic-search ./docs/videos/scripts/record-all-guides.sh
```

Requires: `vhs`, `jq`, `ffmpeg` with `subtitles` (`brew install vhs jq ffmpeg-full`).

---

## Layout

| Path | Purpose |
|------|---------|
| `guides/manifest.json` | Slug catalog + needs (cfg / semantic / osv / …) |
| `guides/<slug>.tape` | VHS script (generated) |
| `guides/<slug>.srt` | Caption cues (generated; retime after first record if needed) |
| `guides/<slug>-no-captions.mp4` | Raw recording |
| `guides/<slug>.mp4` | Captioned deliverable → `public/media/videos/guide-<slug>.mp4` |
| `scripts/gen-guide-tapes.mjs` | Scene catalog → tape + srt |
| `scripts/prep-coolstore.sh` | Symlinks + CoolStore discover/semantic |
| `scripts/record-guide.sh` | `vhs` one slug |
| `scripts/burn-guide-captions.sh` | ffmpeg burn |
| `scripts/record-all-guides.sh` | Batch record + burn |
| `.work/` | Local symlinks (gitignored) |

---

## Site wiring

- `scripts/copy-demos.mjs` copies `docs/videos/guides/*.mp4` (captioned) into `public/media/videos/guide-<slug>.mp4`
- Guide pages (`/docs/guides/<slug>/`) render `<GuideDemo>` above the markdown when the MP4 exists

After recording, commit the captioned `guides/<slug>.mp4` files (skip bulky `*-no-captions.*` and `.gif` if desired — both are gitignored by default).

---

## Retiming captions

Generated `.srt` timings are estimates from typing length + `Sleep`. After a record:

```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 \
  docs/videos/guides/blast-radius-analysis-no-captions.mp4
# edit docs/videos/guides/blast-radius-analysis.srt, then re-burn
./docs/videos/scripts/burn-guide-captions.sh blast-radius-analysis
```

To change commands or caption copy, edit `scripts/gen-guide-tapes.mjs` and regenerate.

## Localized sidecars

English recordings are the masters. Do not create a full MP4 copy per locale by default.

Use:

```text
docs/videos/agent/recordings/<slug>.mp4       English master
content/i18n/<locale>/videos/captions/<slug>.vtt
content/i18n/<locale>/videos/transcripts/<slug>.json
content/i18n/<locale>/videos/scripts/<slug>.md
public/media/captions/<slug>/<locale>.vtt     deployed caption sidecar
public/i18n/<locale>/images/                  localized posters/screenshots
```

A localized voiceover is a separate reviewed track, not a replacement for the English master. Keep technical commands and identifiers in English.
