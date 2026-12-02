import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

type YouTubeConfig = {
  demo?: { agent?: string; cli?: string; teaser?: string };
  videos?: Record<string, string>;
};

let cached: YouTubeConfig | null = null;

function load(): YouTubeConfig {
  if (cached) return cached;
  const file = join(process.cwd(), "docs/videos/youtube.json");
  if (!existsSync(file)) {
    cached = {};
    return cached;
  }
  try {
    cached = JSON.parse(readFileSync(file, "utf8")) as YouTubeConfig;
  } catch {
    cached = {};
  }
  return cached;
}

export function getDemoYouTubeId(kind: "agent" | "cli" | "teaser"): string | undefined {
  const id = load().demo?.[kind]?.trim();
  return id || undefined;
}

export function getGuideYouTubeId(slug: string): string | undefined {
  const id = load().videos?.[slug]?.trim();
  return id || undefined;
}
