# YouTube hosting for rgctl videos

The site currently keeps guide recordings in the repository and copies them into
`public/media/videos` at build time. That is convenient but expensive: the 23 guide
videos are hundreds of megabytes, which bloats the repo and the Pages artifact.

YouTube is a better delivery surface for most public marketing videos, provided
we handle privacy and embeds deliberately.

## Current state

- `docs/videos/agent/recordings/<slug>.mp4` — silent guide recordings
- `docs/videos/agent/recordings/socials/` — voiced 16:9 socials and shorts
- `docs/videos/youtube.json` — optional YouTube ID map
- `src/lib/youtube.ts` — reads the map at build time
- `src/components/youtube-embed.tsx` — privacy-enhanced embed
- `src/components/guide-demo.tsx` — uses YouTube when an ID exists
- `src/components/demo-media.tsx` — uses YouTube for the demo when an ID exists

With empty IDs the site falls back to local MP4s. With IDs set, the page shows a
local poster/play facade; the `youtube-nocookie.com/embed/<id>` iframe is only
loaded after the visitor clicks play.

## Mapping

```json
{
  "demo": {
    "agent": "YOUTUBE_ID_FOR_AGENT_DEMO",
    "cli": "YOUTUBE_ID_FOR_CLI_DEMO",
    "teaser": "YOUTUBE_ID_FOR_30S_TEASER"
  },
  "videos": {
    "blast-radius-analysis": "YOUTUBE_ID",
    "pr-review": "YOUTUBE_ID"
  }
}
```

The demo page uses `demo.agent` and `demo.cli`. Guide pages use
`videos.<guide-slug>`. Missing IDs fall back to the local recording.

## Upload checklist

For every video:

1. Upload as **Unlisted** first; make it Public only after review.
2. Title and description use the same canonical guide URL.
3. Set the language and upload captions/SRT.
4. Add chapters to the description for long walkthroughs.
5. Use a designed thumbnail; do not use a blank terminal frame.
6. Record the YouTube ID in `docs/videos/youtube.json`.
7. Verify the site renders the iframe and that the video plays without the
   creator's account context.

## Privacy caveat

`youtube-nocookie.com` reduces cookies but is still a third-party player. Loading
it can contact Google/YouTube and may set storage depending on the region and
embed settings. It is not equivalent to a self-hosted MP4.

If the site promises “no analytics cookies, no banner,” either:

- use a **click-to-load** facade that only mounts the YouTube iframe after a
  user action, with a clear notice, or
- host the files on object storage (Cloudflare R2, S3 + CloudFront, Bunny) and
  keep the native `<video>` player.

For a marketing site, a click-to-load facade is the usual compromise: no
third-party request until the visitor chooses to play.

## Removing local files

Do not delete recordings until every mapped video has been verified in
production. Then:

1. Fill `docs/videos/youtube.json` for all guides and both demo videos.
2. Remove `docs/videos/agent/recordings/*.mp4` and the social MP4s only after the
   IDs are committed and the site build succeeds.
3. Remove `copy-demos` logic that copies guide recordings, or keep it as a
   development fallback.
4. Keep the transcripts, scripts, manifests, and design docs — only the large
   binary media moves out of git.
5. Keep the original masters in controlled storage; do not rely on YouTube as
   the only copy.

## Recommendation

Use YouTube for public, discoverable videos. Use **Unlisted + privacy-enhanced
embed + click-to-load** if privacy matters. Keep a local or object-storage
fallback for air-gapped/enterprise contexts and for the repo's own preview.

---

## Removal runbook (all local video payloads)

This is a repository-wide migration, not just a `git rm`. Removing files from the current commit leaves every historical blob in `.git`.

### Current inventory (2026-12-11)

| Measure | Value |
|---|---|
| Tracked video/GIF files | 25 (all used by the site) |
| Working-tree video payload | ~382 MB |
| `.git` directory | ~803 MB |
| Git pack size | ~491 MB |
| Website guide/demo recordings | `docs/videos/agent/recordings/` |
| Dashboard source | `docs/videos/dashboard/` |
| Generated public copies | `public/media/videos/` (ignored) |
| Current YouTube IDs | none (`docs/videos/youtube.json` empty) |

**Cleanup already done:** removed 23 voiced social MP4s, 22 vertical shorts, 12 dashboard montage clips, 1 silent dashboard intermediate, 2 GIF variants, 1 historical VHS MP4, and 1 tracked public dashboard duplicate. The 25 remaining MP4s are all used by the site. Removing files from the current tree does **not** remove them from history.

Do not start the history rewrite while another large PR is open. Rewriting commit SHAs invalidates open PRs, review links, and every contributor's clone.

### Phase A — upload and verify

1. Create/confirm a **brand YouTube channel** owned by the project, not a personal account. Enable 2FA and add more than one owner.
2. Create an OAuth desktop client with YouTube Data API v3 access. Use scopes:
   - `youtube.upload`
   - `youtube.force-ssl` (captions, playlists, metadata)
3. Upload **website videos first**: the 23 guide recordings, the agent demo, CLI demo, dashboard tour, and teaser.
4. Upload socials/shorts separately if they are still needed. They are not required for the site.
5. Upload as **Unlisted**. Private videos cannot be embedded; Public is a separate marketing decision.
6. Set:
   - `embeddable: true`
   - comments off unless moderated
   - not made for kids
   - category: Science & Technology
   - Standard YouTube license unless the project explicitly chooses CC BY
   - title/description with the canonical `https://rgctl.io/docs/guides/<slug>/` URL
   - designed thumbnail from the existing poster
7. Upload reviewed captions. Do not upload the historical VHS SRT blindly; verify it matches the current recording first.
8. Record every ID in `docs/videos/youtube.json`:

```json
{
  "demo": {
    "agent": "ID",
    "cli": "ID",
    "teaser": "ID"
  },
  "videos": {
    "blast-radius-analysis": "ID"
  }
}
```

**Quota:** `videos.insert` costs about 1,600 units. The default 10,000 units/day allows roughly six uploads per day before other API calls. Request a quota increase or spread the 87 uploads across days.

### Phase B — switch the site

1. Fill every ID used by the site. Missing IDs must not silently fall back to a local MP4 once the files are gone.
2. Replace fallback `<video>` elements with a poster + “Watch on YouTube” link or a clear missing-video state.
3. Remove local-video path checks from `src/lib/guide-demos.ts`.
4. Remove video copying from `scripts/copy-demos.mjs`; keep poster copying.
5. Keep the existing click-to-load [`YouTubeEmbed`](../../src/components/youtube-embed.tsx) facade. No YouTube request occurs before the visitor clicks.
6. Add a YouTube/video section to the privacy page explaining the third-party request after click.
7. Build and verify:

```bash
pnpm build
find out -type f \( -name '*.mp4' -o -name '*.mov' -o -name '*.webm' \)
# expected: no output
```

8. Check each guide page and `/demo/` with network tools: no local MP4 request, and no YouTube request until play.

### Phase C — remove files from the repository

After the IDs are committed and production is verified:

```bash
git rm -r docs/videos/agent/recordings
git rm public/media/videos/*.mp4
git rm docs/videos/user-guide-cli.*
git rm docs/videos/guides/*.mp4
# keep scripts, transcripts, SRT/VTT, manifests, posters, and youtube.json
```

Add ignores for future binaries:

```gitignore
docs/videos/**/*.mp4
docs/videos/**/*.mov
docs/videos/**/*.webm
public/media/videos/
```

Commit this as a normal, reviewable change. This removes files from the current tree **but not from history**.

### Phase D — optional history purge

Only do this in a coordinated maintenance window. It rewrites every commit SHA.

```bash
# Fresh mirror clone; never run filter-repo on a dirty working clone
git clone --mirror https://github.com/rgctl/rgctl-website.git rgctl-website-purge.git
cd rgctl-website-purge.git

git filter-repo \
  --invert-paths \
  --path-glob '*.mp4' \
  --path-glob '*.mov' \
  --path-glob '*.webm' \
  --path-glob '*.gif'

git push --force --all
git push --force --tags
```

Requirements and consequences:

- install `git-filter-repo` first (`pip install git-filter-repo`)
- close or merge every open PR first
- tell every contributor to re-clone; do not pull/merge after the rewrite
- GitHub may retain unreachable PR objects until support purges them
- forks keep their own history
- tags and release links must be checked
- GitHub may need a support request to finish reclaiming storage

If the goal is only to stop adding new videos, stop after Phase C. If the goal is to shrink clones and GitHub storage, Phase D is required.

### Phase E — verification

```bash
git count-objects -vH
du -sh .git
git ls-files '*.mp4' '*.mov' '*.webm' '*.gif' | wc -l
# expected: 0
```

Also verify:

- every site video has a YouTube ID
- every ID is Unlisted/embeddable and plays in an incognito window
- captions are present and reviewed
- the privacy page discloses the post-click YouTube request
- no `docs/videos/agent/recordings` or `public/media/videos` MP4s remain
- masters are backed up outside YouTube

### Important

YouTube is a delivery surface, not an archive. Keep the original masters in controlled object storage or local backup. YouTube can change policies, remove videos, or limit embeds; the project must be able to re-upload.
