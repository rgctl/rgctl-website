import type { Metadata } from "next";
import Link from "next/link";
import { questions } from "@/lib/questions";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Direct answers about rgctl: what it is, where code runs, which coding agents it supports, caller and impact analysis, PR review, dead code, CVE reachability, and language coverage.",
  alternates: { canonical: "/questions/" },
  ...socialMetadata({
    title: "rgctl questions and direct answers",
    description:
      "Short, source-linked answers to common questions about rgctl's code graph, local execution, coding agents, impact analysis, and security workflows.",
    path: "/questions/",
    type: "article",
  }),
};

export default function QuestionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
        Questions
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        What do you want to know?
      </h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--body)]">
        Short answers with commands, limits, and links to the guide or design
        document. If a question is missing, ask it in{" "}
        <a
          href="https://github.com/rgctl/rgctl/discussions"
          className="underline"
          target="_blank"
          rel="noreferrer"
        >
          GitHub Discussions
        </a>
        .
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {questions.map((question) => (
          <Link
            key={question.slug}
            href={`/questions/${question.slug}/`}
            className="rounded-lg border border-[var(--hairline)] p-5 transition-colors hover:border-[var(--primary)] hover:bg-[var(--canvas-soft)]"
          >
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
              {question.question}
            </h2>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--body)]">
              {question.shortAnswer}
            </p>
            <span className="mt-3 inline-block text-xs font-medium text-[var(--primary)]">
              Read the answer →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
