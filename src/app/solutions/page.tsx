import type { Metadata } from "next";
import Link from "next/link";
import { solutions } from "@/lib/solutions";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Use rgctl for AI code review, legacy modernization, security reachability, and platform-wide coding-agent context.",
  alternates: { canonical: "/solutions/" },
  ...socialMetadata({
    title: "rgctl solutions",
    description: "Structural evidence for review, modernization, security, and platform teams.",
    path: "/solutions/",
    type: "article",
  }),
};

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">Solutions</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        What are you trying to make safer?
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        The same code graph supports review, modernization, security, and
        platform teams. Pick the problem, not the command.
      </p>
      <div className="mt-9 space-y-3">
        {solutions.map((solution) => (
          <Link key={solution.slug} href={`/solutions/${solution.slug}/`} className="block rounded-lg border border-[var(--hairline)] p-5 transition-colors hover:border-[var(--primary)] hover:bg-[var(--canvas-soft)]">
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">{solution.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{solution.summary}</p>
            <span className="mt-3 inline-block text-xs font-medium text-[var(--primary)]">Read the solution →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
