#!/usr/bin/env bash
# Build the silent, 30-second homepage teaser from the full agent demo.
#
# 75 seconds of source at 2.5x = 30 seconds. The point is to show the
# question -> evidence rhythm without making visitors wait through model latency.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
SRC="$ROOT/docs/videos/agent/recordings/full-demo.mp4"
OUT="$ROOT/public/media/videos/agent-demo-teaser.mp4"
POSTER="$ROOT/public/media/posters/agent-demo-poster.jpg"

if [ ! -f "$SRC" ]; then
  echo "Missing $SRC — record the full demo first." >&2
  exit 1
fi

mkdir -p "$ROOT/public/media/videos"
ffmpeg -y -ss 0 -t 75 -i "$SRC" \
  -vf "setpts=PTS/2.5,fps=30" \
  -an -c:v libopenh264 -b:v 2M -pix_fmt yuv420p -movflags +faststart \
  "$OUT"
ffmpeg -y -ss 70 -i "$SRC" -frames:v 1 -q:v 2 "$POSTER"

echo "Wrote $OUT (30s, 2.5x) and $POSTER"
