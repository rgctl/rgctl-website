# AGENTS.md — rgctl website

This repository is the rgctl marketing site and documentation hub. It also contains the **coding-agent video pipeline**.

Read this file before changing guide demos. The operational source of truth is under [`docs/videos/agent/`](docs/videos/agent/).

## Repository commands

```bash
pnpm install
pnpm dev                 # local site
pnpm build               # static export into out/
pnpm lint
pnpm check:i18n          # locale catalog completeness / empty-value check
pnpm check:commit-policy # DCO sign-off + no AI attribution trailers
pnpm check:agent-videos  # manifest / script / recording validation
pnpm agent:record:all    # record every script that is not already recorded or VHS
```

The product repository is normally a sibling checkout at `../rbuilder` (override with `RGCTL_REPO`). The demos use `rgctl` from that checkout or from `PATH`.

## Website i18n and new languages

The site uses **next-intl**. English is the only published locale and stays unprefixed.

- Locale registry, catalogs, request config: [`src/i18n/`](src/i18n/README.md)
- Localized docs: [`content/i18n/`](content/i18n/README.md)
- Localized assets: [`public/i18n/`](public/i18n/README.md)
- Shared media/captions: [`public/media/`](public/media/README.md)
- **Adding a language:** follow [`i18_new_language.md`](i18_new_language.md) step by step.

Do not place translations in `content/docs/`; that tree is generated and wiped. Do not duplicate English video masters per locale; add caption/transcript sidecars instead.

## Where the video pieces live

```text
docs/videos/agent/
├── manifest.json          # guide → script, status, recording metadata
├── scripts/<slug>.md      # user-voice questions and expected evidence
├── automation/            # recorder, Claude adapter, renderers
├── recordings/<slug>.mp4  # silent guide videos used by the site
├── recordings/socials/
│   ├── <slug>.mp4          # 16:9 guide + voiceover
│   ├── <slug>.voiceover.mp3
│   ├── shorts/<slug>.mp4   # 1080x1920 native short
│   └── manifest.json
├── transcripts/<slug>.json
├── voiceover/
│   ├── script/<slug>.md   # spoken narration
│   ├── sound/<slug>.mp3   # generated voiceover
│   ├── build.mjs          # ElevenLabs + ffmpeg pipeline
│   ├── compose.mjs        # video + voiceover
│   ├── shorts.mjs         # 9:16 social cutdowns
│   ├── check.mjs
│   └── manifest.json
├── setup-demo.sh          # install agent pack + index a fixture
├── CONTRIBUTING.md
├── RECORDING.md
└── .env.demo.agent.example
```

The site copies `recordings/<slug>.mp4` to `public/media/videos/guide-<slug>.mp4` at build time. `src/lib/guide-demos.ts` reads the agent manifest, and guide pages render the matching video.

`docs/videos/` is the historical VHS tree. Do not add new guide videos there.

## Prerequisites

- Node.js 22 and pnpm
- Playwright Chromium (the recorder finds a cached browser automatically)
- `ffmpeg` and `ffprobe`
- `rgctl`, built from the product repo:
  ```bash
  cargo build --release --bin rgctl --manifest-path ../rbuilder/Cargo.toml
  ```
- Claude Code (`claude`) for real recordings
- A DeepSeek API key for the recording agent

## Credentials

The key is **never committed**:

```bash
cp docs/videos/agent/.env.demo.agent.example docs/videos/agent/.env.demo.agent
# edit DEEPSEEK_API_KEY
```

The file is ignored by `docs/videos/agent/.gitignore`. Keep it local. The recorder loads it directly; do not export the key into shell history or commit it into transcripts.

Claude Code uses DeepSeek's Anthropic-compatible endpoint:

```text
https://api.deepseek.com/anthropic   model: deepseek-flash
```

## Prepare fixtures

### Standard Java guides (CoolStore)

```bash
INDEX_ARGS='-l java --with-git --with-cfg --with-universe' \
  ./docs/videos/agent/setup-demo.sh --agent claude
```

This installs the agent pack into `example/coolstore-weblogic` and builds the graph. Use a disposable checkout or clean `.claude/` and `.rgctl/` after recording.

### Markdown guide

```bash
FIXTURE=example/k8s-website INDEX_ARGS='' \
  ./docs/videos/agent/setup-demo.sh --agent claude --skip-index
```

### Community detection (metasfresh)

`example/metasfresh-4.9.8b` already has a large indexed graph (roughly 960k nodes and 3M edges):

```bash
FIXTURE=example/metasfresh-4.9.8b \
  ./docs/videos/agent/setup-demo.sh --agent claude --skip-index
```

### PR review (real PR #2)

The PR review recording uses [sshaaf/coolstore-weblogic PR #2](https://github.com/sshaaf/coolstore-weblogic/pull/2) against `sshaaf/main`. Build a disposable fixture and both graph states:

```bash
mkdir -p docs/videos/agent/.work/fixtures
git clone ../rbuilder/example/coolstore-weblogic \
  docs/videos/agent/.work/fixtures/pr-review
cd docs/videos/agent/.work/fixtures/pr-review

git remote add sshaaf https://github.com/sshaaf/coolstore-weblogic.git
git fetch sshaaf refs/pull/2/head:pr-2 refs/heads/main:sshaaf-main
git fetch --unshallow sshaaf

git checkout sshaaf-main
FIXTURE="$PWD" INDEX_ARGS='-l java --with-git --with-cfg' \
  ../../../setup-demo.sh --agent claude
mkdir -p .rgctl-base
cp -a .rgctl/. .rgctl-base/.rgctl/

git checkout pr-2
FIXTURE="$PWD" INDEX_ARGS='-l java --with-git --with-cfg' \
  ../../../setup-demo.sh --agent claude
```

The relative path to `setup-demo.sh` above assumes the fixture is at `docs/videos/agent/.work/fixtures/pr-review`; adjust it if you use another location. Keep the PR fixture under `.work/`; it is ignored.

## Record

### One guide

```bash
# No-key pipeline smoke test
pnpm agent:record --slug blast-radius-analysis --agent mock

# Real recording
pnpm agent:record --slug blast-radius-analysis --agent claude

# Publish: recordings/<slug>.mp4 + transcripts/<slug>.json + manifest
pnpm agent:record --slug blast-radius-analysis --agent claude --publish

# Render an existing transcript without a model call
pnpm agent:record --slug blast-radius-analysis --agent claude \
  --transcript docs/videos/agent/transcripts/blast-radius-analysis.json --publish
```

For the PR fixture, run this from the **website repo root**:

```bash
PR_FIXTURE="$PWD/docs/videos/agent/.work/fixtures/pr-review"

pnpm agent:record --slug pr-review --agent claude \
  --fixture "$PR_FIXTURE" \
  --publish
```

### Preflight indexing

The recorder refreshes the fixture before the agent session starts. If the
fixture already has `.rgctl/`, it runs `rgctl update`; if not, it runs
`rgctl discover . $DEMO_PREFLIGHT_INDEX_ARGS`. This happens outside the
recorded video, so the first agent question does not spend its opening seconds
waiting for a cold or stale graph.

```text
Preflight: rgctl update (refresh stale graph before recording)
Graph already current (no files changed)
```

Keep the index warm before a take. To disable preflight deliberately, set
`DEMO_PREFLIGHT=0`.

### All guides

```bash
pnpm agent:record:all
```

The batch runner skips `recorded` and `vhs` entries. It is sequential because each run is a real agent session; expect roughly 30–60 minutes and model usage. Retry a single failed slug rather than rerunning everything.

## What the recorder does

1. Parses the blockquoted questions from `scripts/<slug>.md`.
2. Runs Claude Code with `--output-format stream-json` in one session.
3. Captures assistant text, tool calls, tool results, and captions.
4. Redacts local paths and removes `nvm` noise.
5. Renders the branded 1920×1080 page with Playwright.
6. Encodes H.264 with ffmpeg.
7. With `--publish`, updates `manifest.json` and runs `check.mjs`.

The session pane shows only questions and answers. Commands and outputs appear in the Evidence panel. Evidence is filtered to `rgctl` commands only. The “Why it matters” caption stays visible for the whole session.

## Build voiceover audio

Every video has a narration script at `docs/videos/agent/voiceover/script/<slug>.md`. The pipeline turns the `Intro`, `Beat`, and `Outro` blockquotes into one MP3 per video with the ElevenLabs CLI.

```bash
cp docs/videos/agent/voiceover/.env.voiceover.example   docs/videos/agent/voiceover/.env.voiceover
# set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID

pnpm voiceover:build -- --slug blast-radius-analysis --publish
pnpm voiceover:build:all
pnpm voiceover:check
```

Use `--dry-run` to inspect the parsed sections without calling the API, and `--mock` to generate silent stems and test the ffmpeg join.

The pipeline uses `elevenlabs` from `PATH` or falls back to `npx --yes @elevenlabs/cli@1.13.0`. Outputs are `voiceover/sound/<slug>.mp3`; per-section stems are ignored. The generated manifest records section timings for editing.

For short-form narration, DeepSeek TTS is available as a simpler provider
(`stella`/`tide`, no cloning). Use `voiceover/deepseek-tts.mjs` and pass the WAV
to `voiceover:shorts --audio`.


## Run video and audio generation in parallel

Video recording and voiceover generation are independent and should run at the same time when possible. Video uses the DeepSeek/Claude runner and the fixture graph; audio uses the ElevenLabs CLI and reads only the voiceover scripts. They do not share a manifest.

Start both as background jobs and keep separate logs:

```bash
mkdir -p .work/logs

pnpm agent:record:all > .work/logs/videos.log 2>&1 &
video_pid=$!

pnpm voiceover:build:all > .work/logs/voiceover.log 2>&1 &
audio_pid=$!

wait "$video_pid"; video_status=$?
wait "$audio_pid"; audio_status=$?

echo "video=$video_status audio=$audio_status"
tail -n 20 .work/logs/videos.log
tail -n 20 .work/logs/voiceover.log
```

This is the **recommended two-job setup**: one sequential video batch plus one sequential audio batch. Audio is mostly network and ffmpeg work, so it overlaps well with the long model/tool waits in video recording. Generate audio for a guide as soon as its voiceover script is final; it does not need to wait for the video take.

### Parallelism limits

- **One video recorder at a time per fixture.** Concurrent Claude sessions against the same `.rgctl` index, agent pack, and working tree will collide. If you need parallel video captures, give each recorder a separate fixture copy and do not run `--publish` concurrently.
- **Do not run two `--publish` writers for the same manifest.** The video manifest and the voiceover manifest are separate, but two video `record.mjs --publish` processes or two `voiceover:build --publish` processes race on their respective files. Publish sequentially, or let the batch runner own publishing.
- **Keep at most one video batch and one audio batch on a small machine.** ffmpeg joins and Chromium renders are CPU-heavy; reduce parallelism before increasing it.
- **Both pipelines resume.** Video skips `recorded`/`vhs` entries; audio skips an existing `sound/<slug>.mp3` unless `--force`. If one side fails, retry the single item, not the whole batch.
- **Do not edit scripts while a batch reads them.** Finish question and voiceover script edits first; then start both batches.
- **Shorts are native renders.** `shorts.mjs` does not crop the guide MP4. It renders `short.html` from the transcript, then muxes `recordings/socials/<slug>.mp4` audio. If the short layout or intro/outro changes, regenerate shorts; do not reuse an old crop.
- **Guides stay silent.** The website uses `recordings/<slug>.mp4` only. Voiced copies and shorts are generated locally under `recordings/socials/` (not committed) and must never be copied into `public/media/videos` or used as the guide demo.

After both jobs finish, compose the two outputs:

```bash
pnpm voiceover:compose:all
```

This writes `docs/videos/agent/recordings/socials/<slug>.mp4` with the guide picture and voiceover audio. It is a social export only; the website keeps using the silent `recordings/<slug>.mp4` guide video.

Then make the vertical social cutdowns:

```bash
pnpm voiceover:shorts:all
```

This renders `docs/videos/agent/recordings/socials/shorts/<slug>.mp4` at 1080×1920 with a **native short layout** from the transcript: WHY IT MATTERS at the top, chat only, one rgctl command at a time in a bottom EVIDENCE box, and short-specific intro/outro frames. It does not crop the 16:9 guide video. The default keeps the first two question blocks; use `--questions` to change that.

Finally run the combined validator:

```bash
pnpm check:agent-videos
```

That checks the video manifest, scripts, recordings, voiceover scripts, and generated audio references. It does not validate socials media; inspect `recordings/socials/` before publishing. Then build the site with `pnpm build`.

Intro/outro and quality settings are in `docs/videos/agent/.env.demo.agent`:

```text
DEMO_VIEWPORT_WIDTH=1920
DEMO_VIEWPORT_HEIGHT=1080
DEMO_INTRO_MS=2800
DEMO_OUTRO_MS=3000
DEMO_VIDEO_CRF=16
DEMO_VIDEO_BITRATE=10M
```

Use a disposable fixture for `bypassPermissions`. Do not run the recorder with auto-approval against a real checkout.

## Validate and publish to the site

```bash
pnpm check:agent-videos
pnpm build
```

The build copies agent recordings into `public/media/videos/guide-<slug>.mp4`. Confirm:

```bash
ls out/media/videos/guide-*.mp4 | wc -l
# 23
```

`src/lib/guide-demos.ts` builds the page metadata from the agent manifest and script goals. `src/components/guide-demo.tsx` labels the player “Agent walkthrough”.

### CLI Command Reference exception

The CLI command reference intentionally keeps the old VHS walkthrough. `scripts/copy-demos.mjs` copies `docs/videos/user-guide-cli.mp4` to `public/media/videos/guide-cli-command-reference.mp4`, and the guide-demo component labels it “CLI walkthrough (VHS)”. Its manifest status is `vhs`, not `recorded`; do not re-record it unless the product decision changes.

## Common failures

- **`page.waitForFunction` timeout**: the transcript likely contains a shell fragment such as `$'` that corrupts `String.replace`. The timeline replacement must use a function; do not use a string replacement with `$`-bearing JSON.
- **Claude timeout**: one question exceeded `CLAUDE_TIMEOUT_MS` (currently 600s). Retry the single guide; do not rerun the whole batch.
- **Agent sees no graph**: confirm `which rgctl`, the fixture `.rgctl/`, and `rgctl status`. The agent’s shell must see the same binary as yours.
- **PR review has no deltas**: check `.rgctl-base/.rgctl/` and the base/head refs. A PR with an unrelated history will produce empty deltas.
- **Large media**: recordings are ~5–15 MB each; 23 videos are roughly 250 MB. Prefer re-rendering from a transcript over re-running the model.

## Commit policy

Every PR commit must include a DCO sign-off:

```bash
git commit -s
```

The commit policy CI rejects missing `Signed-off-by:` lines and AI-agent attribution trailers such as `Co-Authored-By: Claude` or `Generated with …`. Run `pnpm check:commit-policy` before opening a PR.

## Do not commit

- `.env.demo.agent`
- `.env.voiceover`
- `docs/videos/agent/voiceover/sound/*/`
- `.work/`
- `recordings/.work/`
- generated `.claude/`, `.cursor/`, `.agents/` fixtures
- raw test videos or `pr-review-test.*`
