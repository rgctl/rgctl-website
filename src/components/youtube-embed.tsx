"use client";

import { useState } from "react";

type YouTubeEmbedProps = {
  id: string;
  title: string;
  poster?: string;
  className?: string;
};

/**
 * Click-to-load YouTube facade.
 *
 * No request is sent to YouTube until the visitor chooses to play. That keeps
 * the page consistent with the site's no-third-party-request-before-consent
 * posture. The player uses the privacy-enhanced domain after activation.
 */
export function YouTubeEmbed({ id, title, poster, className }: YouTubeEmbedProps) {
  const [active, setActive] = useState(false);

  return (
    <div className={className}>
      {active ? (
        <iframe
          className="block aspect-video w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group relative block aspect-video w-full overflow-hidden bg-[#0a0e14] text-left"
          aria-label={`Play ${title} on YouTube`}
        >
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
          ) : (
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#123040_0%,#080b0f_70%)]" />
          )}
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/45 backdrop-blur">
              <span className="ml-1 block h-0 w-0 border-y-[12px] border-l-[20px] border-y-transparent border-l-white" />
            </span>
            <span className="rounded bg-black/60 px-3 py-1.5 text-xs font-medium text-white">Play on YouTube</span>
            <span className="text-[11px] text-white/60">Loads the YouTube player after you click</span>
          </span>
        </button>
      )}
    </div>
  );
}
