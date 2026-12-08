import { withBase, cn } from "@/lib/utils";
import { YouTubeEmbed } from "@/components/youtube-embed";

type DemoMediaProps = {
  kind?: "cli" | "agent" | "dashboard";
  className?: string;
  caption?: string;
  youtubeId?: string;
  /** Prefer looping GIF instead of HTML5 MP4 video. */
  preferGif?: boolean;
};

const assets = {
  agent: {
    mp4: "/media/videos/agent-demo.mp4",
    poster: "/media/posters/agent-demo-poster.jpg",
    label: "Agent walkthrough",
    blurb:
      "A coding agent answers a real change question with rgctl: callers, blast radius, external entry points, and a review-ready risk summary.",
    alt: "rgctl agent walkthrough: blast radius and caller analysis",
  },
  dashboard: {
    mp4: "/media/videos/rgctl-dashboard-tour.mp4",
    poster: "/media/posters/rgctl-dashboard-poster.jpg",
    label: "Dashboard walkthrough",
    blurb:
      "The rgctl dashboard on the metasfresh fixture: architecture, communities, taint, CFG/PDG, blast radius, and Ask.",
    alt: "rgctl dashboard walkthrough: architecture, communities, taint, CFG, PDG, blast radius, and Ask",
  },
  cli: {
    mp4: "/media/videos/user-guide-cli.mp4",
    gif: "/media/videos/user-guide-cli.gif",
    poster: "/media/posters/user-guide-cli-poster.jpg",
    label: "CLI walkthrough",
    blurb:
      "A command-level tour: discover, find, callers, blast-radius, Fast-Leiden communities, PageRank, Hybrid CPG, program slicing, clones, semantic search, CI policy gates, PR review & AI agent skills.",
    alt: "rgctl CLI demo: discover, structured queries, blast-radius, communities, CPG slicing, clones, semantic search, policy gates, and agent skills",
  },
} as const;

export function DemoMedia({
  kind = "cli",
  className,
  caption,
  youtubeId,
  preferGif = false,
}: DemoMediaProps) {
  const asset = assets[kind];
  const mp4 = withBase(asset.mp4);
  const gif = "gif" in asset && asset.gif ? withBase(asset.gif) : null;
  const poster = withBase(asset.poster);
  const useGif = preferGif && gif;

  return (
    <figure className={cn("space-y-3", className)}>
      <div className="overflow-hidden rounded-lg border border-[var(--hairline)] bg-[var(--surface)]">
        <div className="flex items-center gap-1.5 border-b border-[var(--hairline)] bg-[var(--canvas-soft)] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--mute)]/40" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--mute)]/40" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--mute)]/40" aria-hidden />
          <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--mute)]">
            {asset.label}
          </span>
        </div>
        {youtubeId ? (
          <YouTubeEmbed id={youtubeId} title={asset.alt} poster={poster} />
        ) : useGif ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={gif}
            alt={asset.alt}
            className="block h-auto w-full"
            loading="eager"
          />
        ) : (
          <video
            className="block h-auto w-full"
            controls
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={asset.alt}
          >
            <source src={mp4} type="video/mp4" />
          </video>
        )}
      </div>
      <figcaption className="text-sm text-[var(--mute)]">
        {caption ?? asset.blurb}
      </figcaption>
    </figure>
  );
}
