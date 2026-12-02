# rgctl dashboard demo (metasfresh fixture)

A 42-second, captioned tour of the **rgctl dashboard** recorded on the metasfresh fixture.

## Storyboard

1. **Architecture** — 960,381 nodes, 256 packages
2. **Largest district** — click a building to focus the 67,410-member package
3. **Inside the district** — 1,500 members and their calls
4. **Communities pane** — 68 Fast-Leiden communities, with labels
5. **Community overlay** — the same graph colored by community
6. **Taint** — 795 source-to-sink flows; pick a function
7. **CFG** — control flow inside the tainted function
8. **PDG** — def-use edges and data dependence
9. **Blast radius** — 25.050 score, 1 direct caller, zone 1; the function dropdown is visible
10. **Ask** — natural-language retrieval with graph evidence
11. **Understand** — source and control flow for the hit
12. **One graph. Every view.**

Each scene is a clean still. Captions are burned into the final file.

## Prerequisites

```bash
# From ../rbuilder
./target/release/rgctl -r example/metasfresh-4.9.8b discover . --full
./target/release/rgctl -r example/metasfresh-4.9.8b serve --host 127.0.0.1 --port 8080
```

The recording assumes the rebuilt rgctl v2 dashboard bundle. The older embedded bundle
rejected the v5 graph payload with `unsupported payload format version 5 (expected 2)`.

## Capture and build

```bash
# Capture the 13 dashboard states into scenes/
node docs/videos/dashboard/capture-dashboard-scenes.mjs

# Cut them into stills, burn captions
node docs/videos/dashboard/build-dashboard-montage.mjs
```

Outputs:

- `rgctl-dashboard-tour.mp4` — final, 42s, captions burned in
- `rgctl-dashboard-tour.srt` — caption source
- `scenes/` — captured states
- `clips/` and `*-silent.mp4` — intermediates, safe to delete

This is a local-machine demo, not a benchmark.

## GIF

A captioned, looping GIF is generated from the final video:

```bash
ffmpeg -y -i rgctl-dashboard-tour.mp4 \
  -vf "fps=10,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=5" \
  -loop 0 rgctl-dashboard-tour.gif
```

- 960×540
- 10 fps
- 42 seconds, loops
- ~2.3 MB
