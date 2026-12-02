import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSolution, solutions } from "@/lib/solutions";
import { socialMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getSolution(slug);
  if (!item) return {};
  const path = `/solutions/${item.slug}/`;
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: path },
    ...socialMetadata({ title: item.title, description: item.summary, path, type: "article" }),
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const item = getSolution(slug);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]"><Link href="/solutions/" className="hover:text-[var(--ink)]">Solutions</Link> / {item.slug}</p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">{item.title}</h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">{item.summary}</p>

      <section className="mt-8 rounded-lg border-l-2 border-[var(--primary)] bg-[var(--canvas-soft)] p-5">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">The problem</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{item.problem}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--ink)]">What rgctl does</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
          {item.approach.map((step) => <li key={step}>— {step}</li>)}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--ink)]">What changes for the team</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {item.outcomes.map((outcome) => <div key={outcome} className="rounded border border-[var(--hairline)] p-4 text-sm leading-relaxed text-[var(--body)]">{outcome}</div>)}
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-[var(--hairline)] p-5">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">What it does not prove</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
          {item.limits.map((limit) => <li key={limit}>— {limit}</li>)}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">Go deeper</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.guides.map((link) => <Link key={link.href} href={link.href} className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">{link.label} →</Link>)}
          {item.questions.map((link) => <Link key={link.href} href={link.href} className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">{link.label} →</Link>)}
        </div>
      </section>
    </div>
  );
}
