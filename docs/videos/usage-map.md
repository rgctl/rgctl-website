# Video usage map

Snapshot: 2026-12-11, after removing every video not used by the website.

There are **25 tracked MP4 files**, all directly used on the site:

- **22 guide recordings**
- **3 site-wide demos**

## Directly used on the site

### Guide walkthroughs — 22 files

Each recording is copied by `scripts/copy-demos.mjs` to
`public/media/videos/guide-<slug>.mp4` and rendered by
`GuideDemo` through `src/lib/guide-demos.ts`.

| Recording | Site page |
|---|---|
| `agent-skill.mp4` | `/docs/guides/agent-skill/` |
| `blast-radius-analysis.mp4` | `/docs/guides/blast-radius-analysis/` |
| `ci-policy-checks.mp4` | `/docs/guides/ci-policy-checks/` |
| `clone-detection.mp4` | `/docs/guides/clone-detection/` |
| `community-detection.mp4` | `/docs/guides/community-detection/` |
| `dead-code-detection.mp4` | `/docs/guides/dead-code-detection/` |
| `dependency-injection-and-frameworks.mp4` | `/docs/guides/dependency-injection-and-frameworks/` |
| `discovering-and-indexing.mp4` | `/docs/guides/discovering-and-indexing/` |
| `exporting-graphs.mp4` | `/docs/guides/exporting-graphs/` |
| `graph-metrics.mp4` | `/docs/guides/graph-metrics/` |
| `http-server-and-dashboard.mp4` | `/docs/guides/http-server-and-dashboard/` |
| `hybrid-cpg.mp4` | `/docs/guides/hybrid-cpg/` |
| `inspecting-cfg-pdg-dominance.mp4` | `/docs/guides/inspecting-cfg-pdg-dominance/` |
| `markdown-context-graph.mp4` | `/docs/guides/markdown-context-graph/` |
| `migration-planning.mp4` | `/docs/guides/migration-planning/` |
| `program-slicing.mp4` | `/docs/guides/program-slicing/` |
| `pr-review.mp4` | `/docs/guides/pr-review/` |
| `semantic-search.mp4` | `/docs/guides/semantic-search/` |
| `structured-query.mp4` | `/docs/guides/structured-query/` |
| `vulnerability-and-osv-analysis.mp4` | `/docs/guides/vulnerability-and-osv-analysis/` |
| `vulnerability-reachability.mp4` | `/docs/guides/vulnerability-reachability/` |
| `watch-mode.mp4` | `/docs/guides/watch-mode/` |

### Site-wide demos — 3 files

| Recording | Copied to | Used by |
|---|---|---|
| `docs/videos/agent/recordings/full-demo.mp4` | `public/media/videos/agent-demo.mp4` | Homepage “See an agent use it”; `/demo/` → Agent tab |
| `docs/videos/user-guide-cli.mp4` | `public/media/videos/user-guide-cli.mp4` | `/demo/` → CLI tab; `/docs/guides/cli-command-reference/` via `guide-cli-command-reference.mp4` |
| `docs/videos/dashboard/rgctl-dashboard-tour.mp4` | `public/media/videos/rgctl-dashboard-tour.mp4` | Homepage teaser; `/demo/` → Dashboard tab |

That is **22 guide + 3 site-wide = 25 directly used files**.

## Removed

Removed because they were not used by the website:

- 12 dashboard montage clips (`docs/videos/dashboard/clips/01.mp4` … `12.mp4`)
- `docs/videos/dashboard/metasfresh-dashboard-tour-silent.mp4`
- `docs/videos/dashboard/rgctl-dashboard-tour.gif`
- `docs/videos/user-guide-cli.gif`
- 23 voiced 16:9 social MP4s
- 22 vertical shorts
- 1 historical VHS MP4 (`docs/videos/guides/dead-code-detection.mp4`)
- 1 tracked public dashboard duplicate (`public/media/videos/rgctl-dashboard-tour.mp4`)

`public/media/videos/` is generated at build time; only the source masters are
tracked.

## Notes

- `docs/videos/agent/recordings/cli-command-reference.mp4` does not exist; the
  CLI guide uses the historical `docs/videos/user-guide-cli.mp4`.
- `GuideDemo` is only rendered when `guideDemoMp4Exists()` finds a local MP4 or a
  YouTube ID. With YouTube IDs mapped, local copies can be removed without
  changing page code.
- Dashboard source clips and the silent intermediate were removed; regenerate
  them locally from `docs/videos/dashboard/` if the tour needs rebuilding.
- Both GIF variants were removed; the site uses MP4 only.
