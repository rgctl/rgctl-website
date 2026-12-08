"use client";

import { withBase } from "@/lib/utils";
import { YouTubeEmbed } from "@/components/youtube-embed";

type DemoTeaserProps = {
  youtubeId?: string;
  className?: string;
};

export function DemoTeaser({ youtubeId, className }: DemoTeaserProps) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--surface)] shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] bg-[var(--canvas-soft)] px-4 py-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
            rgctl dashboard
          </span>
          <span className="rounded-full border border-[var(--hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--mute)]">
            42 sec
          </span>
        </div>
        {youtubeId ? (
          <YouTubeEmbed
            id={youtubeId}
            title="rgctl dashboard walkthrough"
            poster={withBase("/media/posters/rgctl-dashboard-poster.jpg")}
          />
        ) : (
          <video
            className="block aspect-video w-full"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={withBase("/media/posters/rgctl-dashboard-poster.jpg")}
            aria-label="rgctl dashboard walkthrough: architecture, communities, taint, CFG, PDG, blast, and Ask"
          >
            <source src={withBase("/media/videos/rgctl-dashboard-tour.mp4")} type="video/mp4" />
          </video>
        )}
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-[var(--mute)]">
        Architecture → communities → taint → CFG/PDG → blast → Ask,
        on the 960,381-node metasfresh fixture.
      </figcaption>
    </figure>
  );
}
