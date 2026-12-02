import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Plain-language definitions for code knowledge graph, blast radius, CFG, PDG, CPG, taint, OpenVEX, SARIF, agent pack, MCP, and other rgctl terms.",
  alternates: { canonical: "/docs/glossary/" },
  ...socialMetadata({
    title: "rgctl glossary",
    description: "Plain-language definitions for code graph and program-analysis terms.",
    path: "/docs/glossary/",
    type: "article",
  }),
};

const terms = [
  ["Code knowledge graph", "A map of code entities (functions, classes, modules, files) and typed relationships (calls, imports, inherits, exposes route). It lets an agent ask structural questions instead of searching text."],
  ["Index / discover", "The process of parsing a repository and writing the graph and analysis sidecars into .rgctl/. Queries then run against the snapshot."],
  ["Snapshot", "A persisted, versioned view of the graph at a particular point in time. rgctl uses snapshots for fast queries and temporal comparisons."],
  ["Blast radius", "The set of code that can reach a changed symbol through modeled call and reference edges, including indirect callers across cycles."],
  ["SCC", "Strongly connected component. Mutually recursive calls are collapsed into one component so reachability does not loop forever."],
  ["CFG", "Control-flow graph. Basic blocks and branch/loop edges for a single function."],
  ["PDG", "Program dependence graph. Statement-level control and data dependence inside a function."],
  ["CPG", "Code property graph. A combined view of AST, control flow, data flow, and calls; rgctl uses a hybrid repository + procedural CPG."],
  ["Dominance", "A block A dominates B when every path from entry to B goes through A. Dominance frontiers and post-dominance drive control dependence."],
  ["Slice", "The statements that can influence a variable at a program point (backward) or are influenced by it (forward)."],
  ["Taint", "Tracking untrusted input from a source to a sink, with sanitizers and rules that can stop or flag the flow."],
  ["OSV", "Open Source Vulnerabilities. A feed of package advisories used to connect dependency versions to affected code."],
  ["OpenVEX", "A machine-readable statement of whether a product is affected, not affected, under investigation, or not exploitable for a vulnerability."],
  ["SARIF", "Static Analysis Results Interchange Format. A JSON format for code-scanning findings and traces."],
  ["Agent pack", "rgctl's installable skills and workflows that teach a coding assistant when and how to query the graph."],
  ["MCP", "Model Context Protocol. A standard way for assistants to call external tools and context servers. Check current rgctl support for your client."],
  ["Deterministic JSON", "Stable, schema-versioned output intended for scripts and agents, rather than free-form text."],
];

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">Docs / Glossary</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Glossary
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        Plain-language definitions for the terms that show up in the guides and
        engineering design documents.
      </p>
      <div className="mt-9 divide-y divide-[var(--hairline)]">
        {terms.map(([term, definition]) => (
          <section key={term} className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
            <h2 className="font-[family-name:var(--font-serif)] text-base font-semibold text-[var(--ink)]">{term}</h2>
            <p className="text-sm leading-relaxed text-[var(--body)]">{definition}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/docs/algorithms/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Algorithms →</Link>
        <Link href="/questions/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Questions →</Link>
      </div>
    </div>
  );
}
