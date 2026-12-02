import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { comparisons, getComparison } from "@/lib/comparisons";
import { socialMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return comparisons.map((comparison) => ({ slug: comparison.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getComparison(slug);
  if (!item) return {};
  const path = `/compare/${item.slug}/`;
  return {
    title: item.title,
    description: item.shortAnswer.slice(0, 155),
    alternates: { canonical: path },
    ...socialMetadata({ title: item.title, description: item.summary, path, type: "article" }),
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const item = getComparison(slug);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
        <Link href="/compare/" className="hover:text-[var(--ink)]">Compare</Link> / {item.slug}
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        {item.title}
      </h1>
      <p className="mt-5 rounded-lg border-l-2 border-[var(--primary)] bg-[var(--canvas-soft)] p-5 text-[17px] leading-relaxed text-[var(--body)]">
        {item.shortAnswer}
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--hairline)] text-[var(--mute)]">
              <th className="py-2 pr-4 font-medium">Capability</th>
              <th className="py-2 pr-4 font-medium">rgctl</th>
              <th className="py-2 font-medium">{item.competitor}</th>
            </tr>
          </thead>
          <tbody className="text-[var(--body)]">
            {item.rows.map((row) => (
              <tr key={row.capability} className="border-b border-[var(--hairline)]">
                <td className="py-3 pr-4 font-medium text-[var(--ink)]">{row.capability}</td>
                <td className="py-3 pr-4">{row.rgctl}</td>
                <td className="py-3">{row.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--hairline)] p-5">
          <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
            Choose {item.competitor} when
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
            {item.chooseOther.map((reason) => <li key={reason}>— {reason}</li>)}
          </ul>
        </div>
        <div className="rounded-lg border border-[var(--hairline)] p-5">
          <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
            Choose rgctl when
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
            {item.chooseRgctl.map((reason) => <li key={reason}>— {reason}</li>)}
          </ul>
        </div>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-[var(--mute)]">
        {item.note} Source: <a href={item.competitorUrl} className="underline" target="_blank" rel="noreferrer">{item.competitorUrl}</a>. Last reviewed 2026-12-02.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/questions/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Questions →</Link>
        <Link href="/docs/algorithms/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Algorithms →</Link>
        <Link href="/install/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">Install →</Link>
      </div>
    </div>
  );
}
