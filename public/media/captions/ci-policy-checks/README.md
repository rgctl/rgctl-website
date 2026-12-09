# CI Policy Checks caption pilot

`zh-CN.vtt` is an **unreviewed draft** for the current silent agent recording. A fluent Simplified Chinese reviewer must check the translation and timings before publication. This asset-only pilot does not publish a website locale or connect the track to the live player.

The track gives concise Chinese versions of all four question beats and their visible results, plus the title and end card. It does not translate every answer paragraph, shell command or evidence panel. The UI remains English, as stated in the opening cue. Identifiers such as `ShoppingCartService`, `main` and `CI` are preserved. The gate summary describes the recorded example; it is not a new validation of the example's CI policy.

## Source and timing

- Recording: [`docs/videos/agent/recordings/ci-policy-checks.mp4`](../../../../docs/videos/agent/recordings/ci-policy-checks.mp4)
- Transcript: [`docs/videos/agent/transcripts/ci-policy-checks.json`](../../../../docs/videos/agent/transcripts/ci-policy-checks.json)
- Source revision: `f0fe1c57e30848b025222ec9649c48241ac45aec`
- Recording SHA-256: `40f1ea43196298aec9744d7cf768b41c800d61e52fd99406724505f0e95d5f7c`
- Measured media: 28.320 seconds, 1920 × 1080, 25 fps, no audio stream. The manifest rounds the duration to 28.3 seconds.
- The historical 15.8-second VHS SRT was not used for timing or content.

| Visible beat | Draft cue range | Coverage |
| --- | --- | --- |
| Opening | 3.880–13.040 s | Changed `ShoppingCartService`, comparison with `main`, no new violations |
| Triage | 13.240–15.640 s | New, existing and resolved findings; all category counts are zero |
| Scoping | 15.920–19.720 s | Gate on newly introduced violations |
| Fix | 19.960–23.880 s | Ask for the failing rule and triggering symbol/file; this recording has no failing rules |

Question and result times were checked against the recording's frames, rather than estimated from the transcript's wall-clock session duration. The final cue ends at 27.760 seconds, before the video ends.

## Readability review

The public Caption Pace v0.9.1 checker was used as a local review aid with the `zh-hans` profile (9 characters/second, 16 characters/line). The upstream project does not need to install it.

The unbroken `ShoppingCartService` identifier exceeds that profile's 16-character line guideline. It is retained for exact correspondence with the recording and needs a reviewer decision; the identifier was not shortened or split. The review thresholds are heuristics, not a certification of translation quality or accessibility.

For review, open the existing recording with this sidecar in a WebVTT-capable player. Check all four questions and results, Chinese wording, technical terms, cue transitions and readable display size. Keep this track unconnected to the live player until the review is complete.

This original caption contribution is provided under the repository's MIT license. AI assistance is disclosed in the pull request description. No video master, transcript, runtime dependency, locale route, language switcher or sitemap is changed.
