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
