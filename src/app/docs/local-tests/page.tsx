import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Local test notes",
  description:
    "Single-machine indexing observations for rgctl on Linux kernel, rustc, and metasfresh. These are local test notes, not a controlled benchmark.",
  alternates: { canonical: "/docs/local-tests/" },
  ...socialMetadata({
    title: "rgctl local test notes",
    description: "Single-machine observations, commands, and caveats.",
    path: "/docs/local-tests/",
    type: "article",
  }),
};

const rows = [
  ["Linux kernel", "72.4k files", "1.76M nodes", "6.35M edges", "~48.1s cold discover"],
  ["rustc", "37.6k files", "472k nodes", "1.73M edges", "~23.5s cold discover"],
  ["metasfresh", "11.1k Java files", "313k nodes", "1.03M edges", "~9.3s default; ~26.0s --full"],
];

export default function LocalTestsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">Docs / Local tests</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Local test notes
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        These are single-machine observations from project test runs. They are
        not a controlled benchmark: hardware, repository state, build flags,
        and cache state all affect the result. Run the commands yourself before
        making a procurement or architecture decision.
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--hairline)] text-[var(--mute)]">
              <th className="py-2 pr-4 font-medium">Corpus</th>
              <th className="py-2 pr-4 font-medium">Input</th>
              <th className="py-2 pr-4 font-medium">Graph</th>
              <th className="py-2 pr-4 font-medium">Edges</th>
              <th className="py-2 font-medium">Observed</th>
            </tr>
          </thead>
          <tbody className="text-[var(--body)]">
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-[var(--hairline)]">
                {row.map((cell) => <td key={cell} className="py-3 pr-4">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-8 rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">What “not a benchmark” means</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
          <li>— Not run across multiple hardware profiles.</li>
          <li>— Not compared against another tool with the same methodology.</li>
          <li>— Not a guarantee for your repository or language mix.</li>
          <li>— Cold discover timings exclude an existing .rgctl cache.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">Reproduce locally</h2>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--hairline)] bg-[var(--code-bg)] p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--tok-plain)]">
{`rm -rf .rgctl
time rgctl discover .
rgctl status`}
        </pre>
        <p className="mt-2 text-xs text-[var(--mute)]">
          The product README contains the complete cold-profile commands and
          corpus details:{" "}
          <a href="https://github.com/rgctl/rgctl#performance" className="underline" target="_blank" rel="noreferrer">
            github.com/rgctl/rgctl#performance
          </a>
          .
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/docs/algorithms/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Algorithms →</Link>
        <Link href="/questions/what-is-rgctl/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">What is rgctl? →</Link>
      </div>
    </div>
  );
}
