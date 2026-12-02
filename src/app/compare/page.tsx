import type { Metadata } from "next";
import Link from "next/link";
import { comparisons } from "@/lib/comparisons";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Compare rgctl",
  description:
    "How rgctl compares with grep, LSP, Codebase Memory MCP, Graphify, Moderne, and Code-Graph-RAG — with when the other tool is the better fit.",
  alternates: { canonical: "/compare/" },
  ...socialMetadata({
    title: "Compare rgctl",
    description: "Factual comparisons for code intelligence, agent context, impact analysis, migration, and security.",
    path: "/compare/",
    type: "article",
  }),
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">Compare</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Choose the right tool for the job
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        rgctl is not the right fit for every problem. These pages state what
        each alternative does well, when it is the better choice, and where
        rgctl is different.
      </p>
      <div className="mt-9 space-y-3">
        {comparisons.map((comparison) => (
          <Link
            key={comparison.slug}
            href={`/compare/${comparison.slug}/`}
            className="block rounded-lg border border-[var(--hairline)] p-5 transition-colors hover:border-[var(--primary)] hover:bg-[var(--canvas-soft)]"
          >
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
              {comparison.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{comparison.summary}</p>
            <span className="mt-3 inline-block text-xs font-medium text-[var(--primary)]">
              Read the comparison →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
