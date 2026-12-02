import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "rgctl documentation: evaluate the code graph, read the algorithm and design docs, learn the CLI, or go straight to the task guides.",
  alternates: { canonical: "/docs/" },
  ...socialMetadata({
    title: "rgctl documentation",
    description:
      "Start with the question, the guide, the algorithm, or the engineering design.",
    path: "/docs/",
    type: "article",
  }),
};

const paths = [
  {
    title: "I have a question",
    body: "Direct answers about local execution, supported agents, impact analysis, PR review, dead code, CVEs, and language coverage.",
    href: "/questions/",
    label: "Browse questions",
  },
  {
    title: "I want a task guide",
    body: "Step-by-step workflows with recorded agent sessions and real fixtures: indexing, blast radius, CFG/PDG, security, migration, and review.",
    href: "/docs/guides/",
    label: "Browse guides",
  },
  {
    title: "I want to understand the algorithms",
    body: "How extraction, graph storage, reachability, centrality, communities, slicing, taint, semantic search, and review work — with limits.",
    href: "/docs/algorithms/",
    label: "Read algorithms",
  },
  {
    title: "I need the implementation detail",
    body: "Engineering design documents with byte layouts, invariants, CLI contracts, performance guardrails, and known boundaries.",
    href: "/docs/design/",
    label: "Open design docs",
  },
  {
    title: "I need the reference",
    body: "CLI taxonomy, JSON schemas, policy format, language matrix, and the user guide.",
    href: "/docs/user-guide/",
    label: "Read the user guide",
  },
  {
    title: "I want to contribute",
    body: "Contributor checklist, language testing, tier requirements, and architecture notes.",
    href: "/docs/contributor-checklist/",
    label: "Start contributing",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
        Docs
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Documentation
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        Start with what you need: an answer, a task, an algorithm, or the
        engineering design behind it.
      </p>

      <div className="mt-9 grid gap-4 sm:grid-cols-2">
        {paths.map((path) => (
          <Link
            key={path.href}
            href={path.href}
            className="rounded-lg border border-[var(--hairline)] p-5 transition-colors hover:border-[var(--primary)] hover:bg-[var(--canvas-soft)]"
          >
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
              {path.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{path.body}</p>
            <span className="mt-3 inline-block text-xs font-medium text-[var(--primary)]">
              {path.label} →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5 text-sm text-[var(--body)]">
        <p>
          Looking for the engineering design index?{" "}
          <Link href="/docs/design/" className="font-medium text-[var(--primary)] underline">
            Open the design documents
          </Link>
          . Looking for the algorithms map?{" "}
          <Link href="/docs/algorithms/" className="font-medium text-[var(--primary)] underline">
            Open algorithms and implementations
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
