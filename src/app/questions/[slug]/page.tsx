import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestion, questions } from "@/lib/questions";
import { socialMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return questions.map((question) => ({ slug: question.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getQuestion(slug);
  if (!item) return {};
  const path = `/questions/${item.slug}/`;
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: path },
    ...socialMetadata({
      title: item.title,
      description: item.description,
      path,
      type: "article",
    }),
  };
}

export default async function QuestionPage({ params }: Props) {
  const { slug } = await params;
  const item = getQuestion(slug);
  if (!item) notFound();
  const related = item.related.filter(
    (link) =>
      !link.href.startsWith("/docs/guides/") &&
      !item.guides?.some((guide) => guide.href === link.href),
  );

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: item.title,
    description: item.description,
    url: `https://rgctl.io/questions/${item.slug}/`,
    mainEntityOfPage: `https://rgctl.io/questions/${item.slug}/`,
    dateModified: "2026-12-02",
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
        <Link href="/questions/" className="hover:text-[var(--ink)]">
          Questions
        </Link>{" "}
        / {item.slug}
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        {item.question}
      </h1>
      <p className="mt-5 rounded-lg border-l-2 border-[var(--primary)] bg-[var(--canvas-soft)] p-5 text-[17px] leading-relaxed text-[var(--body)]">
        {item.shortAnswer}
      </p>

      <div className="mt-10 space-y-8">
        {item.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--ink)]">
              {section.heading}
            </h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-[var(--body)]">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      {item.agentPrompt ? (
        <section className="mt-10 rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
            Ask your agent
          </p>
          <blockquote className="mt-2 text-[17px] leading-relaxed text-[var(--ink)]">
            “{item.agentPrompt}”
          </blockquote>
          {item.agentResponse ? (
            <>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--mute)]">
                Agent response
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--body)]">
                {item.agentResponse}
              </p>
            </>
          ) : null}
          {item.commands?.length ? (
            <>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--mute)]">
                What the agent runs
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--hairline)] bg-[var(--code-bg)] p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--tok-plain)]">
                {item.commands.join("\n")}
              </pre>
            </>
          ) : null}
          <p className="mt-2 text-xs text-[var(--mute)]">
            You can also run these commands yourself; the agent pack teaches the
            assistant when to use them.
          </p>
        </section>
      ) : null}

      <section className="mt-10 rounded-lg border border-[var(--hairline)] p-5">
        <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
          What it does not prove
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--body)]">
          {item.limitations.map((limitation) => (
            <li key={limitation} className="flex gap-2">
              <span className="text-[var(--primary)]">—</span>
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </section>

      {item.guides?.length ? (
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
            Guides for this question
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {item.guides.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-lg border border-[var(--hairline)] p-4 transition-colors hover:border-[var(--primary)] hover:bg-[var(--canvas-soft)]"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--mute)]">
                  Guide
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-base font-semibold text-[var(--ink)]">
                  {link.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--body)]">
                  Step-by-step workflow with commands and evidence.
                </p>
                <span className="mt-3 inline-block text-xs font-medium text-[var(--primary)]">
                  Open guide →
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
            Related
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <p className="mt-10 text-xs text-[var(--mute)]">
        Last verified: 2026-12-02 · rgctl documentation ·{" "}
        <Link href="/docs/guides/" className="underline">
          All guides
        </Link>
      </p>
    </div>
  );
}
