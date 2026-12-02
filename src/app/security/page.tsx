import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Security and trust",
  description:
    "How rgctl handles source code: local execution, explicit network operations, agent boundaries, open-source auditability, and vulnerability reporting.",
  alternates: { canonical: "/security/" },
  ...socialMetadata({
    title: "rgctl security and trust",
    description: "Local analysis, explicit network boundaries, and open-source auditability.",
    path: "/security/",
    type: "article",
  }),
};

const points = [
  {
    title: "Core analysis runs locally",
    body: "Indexing and graph analysis are local Rust operations over your checkout. The graph is written beneath .rgctl/ in the repository. The core discover/query path does not require uploading the graph to an rgctl service.",
  },
  {
    title: "Network use is explicit",
    body: "Network access is used for explicit operations such as release downloads, OSV advisory fetching, or optional model-backed embedding. Offline modes and local advisory inputs exist for restricted environments.",
  },
  {
    title: "Your agent is a separate boundary",
    body: "rgctl can return compact evidence to Claude Code, Cursor, Codex, or another assistant. That assistant's data-handling policy still applies to whatever you or the agent send to its model. Local rgctl analysis does not make a hosted model private.",
  },
  {
    title: "Source-derived artifacts need protection",
    body: ".rgctl/ can contain symbol names, paths, graph metadata, and analysis results. Treat it like source-derived data: exclude it from public artifacts, review it before sharing, and apply your normal repository access controls.",
  },
];

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">Security</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Security and trust
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        A code-intelligence tool has to be clear about where source code goes.
        These are the boundaries rgctl documents today — not a certification
        claim.
      </p>

      <div className="mt-9 space-y-4">
        {points.map((point) => (
          <section key={point.title} className="rounded-lg border border-[var(--hairline)] p-5">
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">{point.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{point.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">Open source and reporting</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
          rgctl is MIT-licensed and the source is public. Review the implementation
          rather than trusting this page. Report security issues through the
          repository&apos;s security policy rather than a public issue.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
          <a href="https://github.com/rgctl/rgctl/security" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-[var(--primary)]" target="_blank" rel="noreferrer">Security advisories →</a>
          <a href="https://github.com/rgctl/rgctl" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-[var(--primary)]" target="_blank" rel="noreferrer">Source →</a>
          <Link href="/questions/does-rgctl-send-my-code-anywhere/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-[var(--primary)]">Data-flow answer →</Link>
        </div>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-[var(--mute)]">
        This page describes current behavior and is not legal or compliance
        advice. Verify network behavior in your own environment and review your
        coding agent&apos;s data policy separately.
      </p>
    </div>
  );
}
