import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitFork, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DemoMedia } from "@/components/demo-media";
import { HeroDemoPanel } from "@/components/hero-demo-panel";
import { getDemoYouTubeId } from "@/lib/youtube";
import { DemoTeaser } from "@/components/demo-teaser";
import { TerminalBlock } from "@/components/terminal";
import { DISCORD_INVITE, GITHUB_REPO } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** 3×3 capability matrix — rows = depth, cells = differentiators vs grep-only tooling. */
const capabilityRows = [
  {
    label: "Index & ask",
    blurb: "Give your agent a map of the repo instead of making it read every file.",
    cells: [
      {
        title: "discover",
        body: "Index once, query later. A single Rust pass builds the graph and reachability caches, so follow-up questions are lookups, not fresh greps.",
      },
      {
        title: "find · callers",
        body: "Exact relationships, no guesswork. Get callers and typed symbol references in stable -f json with schema_version.",
      },
      {
        title: "semantic",
        body: "Search by intent when you don’t know the name. Opt-in offline embeddings over functions or communities, paired with structural facts so similar names aren’t mistaken for real dependencies.",
      },
    ],
  },
  {
    label: "Program analysis",
    blurb: "Trace what breaks, what changes state, and where untrusted data goes.",
    cells: [
      {
        title: "blast-radius",
        body: "Know what a refactor will break. Deterministic upstream impact at any depth — the call sites an agent must update, in compact JSON it can gate edits on.",
      },
      {
        title: "cpg · slice · inspect",
        body: "See which lines actually touch a value. Statement slices, field mutations, and branch dominance without reading the whole file; slice builds CFG/PDG lazily, discover --with-cfg prebuilds the archive.",
      },
      {
        title: "vuln · threat model",
        body: "Trace untrusted input to the sink, then decide whether an OSV/CVE path is actually reachable. Produce OpenVEX/SARIF and a deterministic threat-model pack with DFD edges and STRIDE candidates.",
      },
    ],
  },
  {
    label: "Architecture & change",
    blurb: "Help your agent see the big picture — and keep risky PRs in check.",
    cells: [
      {
        title: "communities",
        body: "Automatic subsystem boundaries. Hub-stripped Fast-Leiden clustering groups tightly coupled code so agents reason about modules, not a flat bag of functions.",
      },
      {
        title: "metrics",
        body: "Rank load-bearing code with centrality, not guesses. FastPageRank, betweenness, harmonic centrality, and git churn identify the files most likely to hurt when changed.",
      },
      {
        title: "migration · review",
        body: "Plan the refactor, then guard it. Export a dependency-ordered migration_plan.json, or gate PRs with review check / check --policy-file.",
      },
    ],
  },
] as const;

export default function HomePage() {
  const agentDemoYouTubeId = getDemoYouTubeId("agent");
  const teaserYouTubeId = getDemoYouTubeId("teaser");

  return (
    <>
      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <Badge className="mb-5">Open source · MIT · runs locally</Badge>
              <h1 className="max-w-[19ch] font-[family-name:var(--font-serif)] text-[clamp(2rem,4.6vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            Can your coding agent see what breaks before it edits?
          </h1>
          <p className="mt-5 max-w-[62ch] text-[18px] leading-relaxed text-[var(--body)]">
            rgctl gives a coding agent a map of your codebase — every caller,
            exposed endpoint, and dependency it needs to understand — before it
            changes a line. The result is fewer hidden breakages, faster
            reviews, and less context spent reading files.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="/demo/">
                Watch the demo <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link href="#how-it-works">See how it works</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/install/">Install for developers →</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-[var(--mute)]">
            Works with Claude Code, Cursor, Codex, and other coding agents.
            Source analysis runs on your machine.
          </p>
          <details className="mt-7 max-w-3xl rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)]/60 px-4 py-3">
            <summary className="cursor-pointer text-sm font-medium text-[var(--ink)]">
              Prefer the terminal? Copy an install command.
            </summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[var(--ink)]">macOS / Linux</p>
                <TerminalBlock lines={["curl -fsSL https://rgctl.io/install.sh | sh"]} />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[var(--ink)]">Windows PowerShell</p>
                <TerminalBlock lines={["irm https://rgctl.io/install.ps1 | iex"]} />
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--mute)]">
              Then run{" "}
              <code className="font-mono">rgctl install --skill --tools cursor,claude,codex,antigravity,agents</code>.
            </p>
            <p className="mt-2 text-xs text-[var(--mute)]">
              <Link href="/install/" className="underline hover:text-[var(--ink)]">
                See all install options
              </Link>
              {" · "}
              <Link href="/questions/" className="underline hover:text-[var(--ink)]">
                Read the questions
              </Link>
            </p>
          </details>
            </div>
            <DemoTeaser youtubeId={teaserYouTubeId} />
          </div>

          <div className="mt-12">
            <HeroDemoPanel />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-b border-[var(--hairline)] bg-[var(--canvas-soft)]/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
              What is rgctl?
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[var(--body)]">
              rgctl is an index of how your code connects. Build it once, then
              let an agent ask what calls a function, what breaks if it changes,
              which routes expose it, or whether a vulnerable path is actually
              reachable.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Index once",
                body: "Tree-sitter and Rust build a typed graph of symbols, calls, dependencies, routes, and data flow. No repeated full-repo reading.",
              },
              {
                step: "02",
                title: "Ask what connects",
                body: "The agent asks in natural language or JSON: callers, blast radius, communities, slices, vulnerable paths, migration order.",
              },
              {
                step: "03",
                title: "Prove the change",
                body: "Review paths, policy checks, and tests start from graph evidence instead of a blank diff.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-5">
                <span className="font-mono text-[11px] text-[var(--mute)]">{item.step}</span>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Fewer broken changes", "External endpoints and indirect callers are visible before the edit."],
              ["Faster reviews", "Reviewers start with a risk summary, not a blank diff."],
              ["Lower AI cost", "Compact graph answers replace whole-file context."],
              ["Safer migrations", "Dependency order and reachability evidence guide the plan."],
            ].map(([title, body]) => (
              <div key={title} className="rounded border border-[var(--hairline)] p-4">
                <h3 className="text-sm font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--body)]">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
              Does my code leave my machine?
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--body)]">
              Core indexing and analysis run locally. Network access is limited
              to explicit operations such as OSV fetching, release downloads, or
              the coding agent&apos;s own model calls. Your agent&apos;s data policy still applies.
            </p>
            <Link href="/questions/does-rgctl-send-my-code-anywhere/" className="mt-3 inline-block text-sm font-medium text-[var(--primary)] underline">
              Read the local-execution answer →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--canvas-soft)]/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-3 font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
              See an agent use it
            </h2>
            <p className="mb-8 max-w-[65ch] text-[var(--body)]">
              Seven questions, one continuous agent session: orientation,
              change planning, data flow, architecture, migration, review, and
              CVE reachability. The agent chooses the rgctl commands and carries
              graph evidence forward instead of rereading the repository.
            </p>
            <DemoMedia
              kind="agent"
              youtubeId={agentDemoYouTubeId}
              caption="Agent walkthrough — the same question-to-evidence format used in the feature guides. The CLI tour lives on the demo page."
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="mb-3 font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
            Why not just let the agent grep?
          </h2>
          <p className="mb-8 max-w-[62ch] text-[var(--body)]">
            Text search shows where a string appears — not what breaks when you
            change it. Give your agent precomputed structure instead of raw file
            dumps.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--hairline)] text-[var(--mute)]">
                  <th className="py-2 pr-4 font-medium"> </th>
                  <th className="py-2 pr-4 font-medium">Typical agent</th>
                  <th className="py-2 font-medium">Agent with rgctl</th>
                </tr>
              </thead>
              <tbody className="text-[var(--body)]">
                <tr className="border-b border-[var(--hairline)]">
                  <td className="py-3 pr-4 font-medium text-[var(--ink)]">
                    Finding dependencies
                  </td>
                  <td className="py-3 pr-4">Repeated grep + file reads</td>
                  <td className="py-3">
                    1–2 graph lookups (
                    <code className="font-mono text-xs">discover</code> once,
                    then query)
                  </td>
                </tr>
                <tr className="border-b border-[var(--hairline)]">
                  <td className="py-3 pr-4 font-medium text-[var(--ink)]">
                    Context window cost
                  </td>
                  <td className="py-3 pr-4">Whole files into the prompt</td>
                  <td className="py-3">
                    Compact <code className="font-mono text-xs">-f json</code>{" "}
                    rows
                  </td>
                </tr>
                <tr className="border-b border-[var(--hairline)]">
                  <td className="py-3 pr-4 font-medium text-[var(--ink)]">
                    Refactoring safety
                  </td>
                  <td className="py-3 pr-4">Indirect callers missed or guessed</td>
                  <td className="py-3">Exact upstream blast radius at any depth</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[var(--ink)]">
                    Answer reliability
                  </td>
                  <td className="py-3 pr-4">Relationships inferred from names</td>
                  <td className="py-3">Deterministic facts from the typed graph</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-10">
            <h3 className="mb-3 font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
              What have we observed locally?
            </h3>
            <p className="mb-5 max-w-2xl text-sm leading-relaxed text-[var(--mute)]">
              Single-machine observations, not a controlled benchmark. Times
              vary with hardware, repository state, and indexing options. Run
              the same commands on your own checkout before drawing conclusions.
            </p>
            <ul className="grid gap-3 text-sm text-[var(--body)] sm:grid-cols-2 lg:grid-cols-3">
              <li className="rounded-[4px] border border-[var(--hairline)] p-4">
                <b className="font-semibold text-[var(--ink)]">Linux kernel</b>{" "}
                (72.4k files, 1.76M nodes) cold discover in{" "}
                <b className="font-semibold text-[var(--ink)]">~48.1 s</b> ·{" "}
                <b className="font-semibold text-[var(--ink)]">rustc</b> in{" "}
                <b className="font-semibold text-[var(--ink)]">~23.5 s</b> ·{" "}
                <b className="font-semibold text-[var(--ink)]">metasfresh</b> in{" "}
                <b className="font-semibold text-[var(--ink)]">~9.3 s</b>
              </li>
              <li className="rounded-[4px] border border-[var(--hairline)] p-4">
                <b className="font-semibold text-[var(--ink)]">
                  Zero-cold-touch mmap queries
                </b>{" "}
                on the columnar snapshot + content-addressed{" "}
                <code className="font-mono text-xs">FileFacts</code> cache &{" "}
                <code className="font-mono text-xs">rgctl watch</code>
              </li>
              <li className="rounded-[4px] border border-[var(--hairline)] p-4">
                <b className="font-semibold text-[var(--ink)]">
                  69 languages across two tiers
                </b>{" "}
                — 24 Tier-1 deep CFG/PDG plugins + Mainframe (COBOL/PL/I/JCL) +
                42 Tier-2 <code className="font-mono text-xs">tags.scm</code>{" "}
                packs
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="mb-3 font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
            How does rgctl go deeper?
          </h2>
          <p className="mb-10 max-w-[62ch] text-[var(--body)]">
            Most code graphs stop at symbols, callers, and impact. rgctl adds
            precomputed reachability, on-demand CFG/PDG slicing, subsystem
            clustering, centrality and churn rankings, and migration/CI
            artifacts — served as deterministic{" "}
            <code className="font-[family-name:var(--font-mono)] text-[0.9em] text-[var(--ink)]">
              -f json
            </code>{" "}
            so your agent gets a verified answer instead of reading the tree.
          </p>
          <div className="space-y-10">
            {capabilityRows.map((row) => (
              <div key={row.label}>
                <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">
                    {row.label}
                  </h3>
                  <p className="text-sm text-[var(--mute)]">{row.blurb}</p>
                </div>
                <div className="grid gap-6 border-t border-[var(--hairline)] pt-5 md:grid-cols-3">
                  {row.cells.map((cell) => (
                    <div key={cell.title} className="space-y-2">
                      <h4 className="font-[family-name:var(--font-mono)] text-sm text-[var(--primary)]">
                        {cell.title}
                      </h4>
                      <p className="text-[15px] leading-relaxed text-[var(--body)]">
                        {cell.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
              How do I use it with my agent?
            </h2>
            <p className="text-[var(--body)]">
              Install the agent pack (
              <code className="font-mono text-sm">
                rgctl install --skill
              </code>
              ): core skill{" "}
              <code className="font-mono text-sm">rgctl</code> plus{" "}
              <code className="font-mono text-sm">/rgctl:review</code>,{" "}
              <code className="font-mono text-sm">/rgctl:vuln</code>, and{" "}
              <code className="font-mono text-sm">/rgctl:migrate</code> — or
              drop{" "}
              <Link
                href="/agents/"
                className="font-medium text-[var(--primary)] underline"
              >
                AGENTS.md
              </Link>{" "}
              into your repo. The model calls rgctl instead of grepping
              blindly — then reasons on structured impact.
            </p>
            <Button variant="ghost" asChild>
              <Link href="/agents/">
                Agent guide <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              You ask your agent
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
              “Before I change priceShoppingCart, find every caller and endpoint
              in the blast radius.”
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--mute)]">
              The agent runs
            </p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--hairline)] bg-[var(--code-bg)] p-4 font-[family-name:var(--font-mono)] text-[12px] leading-relaxed text-[var(--tok-plain)]">
{`rgctl discover .
rgctl -f json blast-radius "priceShoppingCart" --depth 2`}
            </pre>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
            Where do you want to start?
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "I'm evaluating rgctl",
                body: "See the demo, understand local execution, and read the direct answers.",
                href: "/questions/",
                label: "Read the questions",
              },
              {
                title: "I'm a developer",
                body: "Install the binary, index a repository, and follow the first walkthrough.",
                href: "/install/",
                label: "Install rgctl",
              },
              {
                title: "I'm modernizing a legacy system",
                body: "Check language coverage and the dependency-aware migration planner.",
                href: "/docs/guides/migration-planning/",
                label: "See migration planning",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-[var(--hairline)] p-5">
                <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{item.body}</p>
                <Link href={item.href} className="mt-3 inline-block text-sm font-medium text-[var(--primary)] underline">
                  {item.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-6 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--ink)]">
              Help grow the project
            </h2>
            <p className="max-w-lg text-sm text-[var(--body)]">
              Questions and ideas are welcome on Discord. Star the repo, try
              the ecommerce-java fixture, and share what you build.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <a href={DISCORD_INVITE} target="_blank" rel="noreferrer">
                Join Discord
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
                <Star className="h-4 w-4" /> Star
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href={`${GITHUB_REPO}/fork`} target="_blank" rel="noreferrer">
                <GitFork className="h-4 w-4" /> Fork
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/community/">Community</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
