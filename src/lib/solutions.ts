export type Solution = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  guides: { href: string; label: string }[];
  questions: { href: string; label: string }[];
  limits: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-code-review",
    title: "AI code review with structural evidence",
    summary:
      "Give reviewers and coding agents a call-path impact summary before they read the diff.",
    problem:
      "A line diff shows what changed. It does not show which callers were rewired, which route now exposes a handler, or which policy was crossed. Reviewers reconstruct that context by hand while an agent guesses from file text.",
    approach: [
      "Review the PR against a base graph, not only the working tree.",
      "Scope the delta to git hunks and stable symbol identities.",
      "Report added, removed, and retargeted call edges with before/after call paths.",
      "Run a policy gate and explain new versus existing violations.",
    ],
    outcomes: [
      "Reviewers start with a risk summary instead of a blank diff.",
      "Agents can cite structural evidence in the review comment.",
      "Architecture rules become a reviewable gate, not a wiki page.",
    ],
    guides: [
      { href: "/docs/guides/pr-review/", label: "PR review guide" },
      { href: "/docs/guides/ci-policy-checks/", label: "CI policy checks" },
    ],
    questions: [
      { href: "/questions/can-rgctl-review-a-pull-request/", label: "Can rgctl review a PR?" },
    ],
    limits: [
      "Requires a compatible base snapshot and accurate git refs.",
      "A policy with no real node mappings can pass vacuously.",
      "Structural evidence does not replace tests or human judgment.",
    ],
  },
  {
    slug: "legacy-modernization",
    title: "Legacy modernization with dependency evidence",
    summary:
      "Understand mixed Java, Kotlin, COBOL, and mainframe estates before deciding what to extract first.",
    problem:
      "Large modernization programs fail at the seams: hidden dependencies, shared utilities, and call paths that only appear at runtime. A package diagram is not enough to choose the first extraction.",
    approach: [
      "Index the estate with language-tier coverage across 69 plugins.",
      "Use blast radius, centrality, harmonic closeness, churn, and communities to rank packages.",
      "Generate a dependency-aware migration plan with configurable weights.",
      "Keep a review gate on the resulting changes.",
    ],
    outcomes: [
      "A defensible first-extraction candidate, not a package-name guess.",
      "A dependency-ordered plan that exposes risky seams early.",
      "Evidence for why a package is or is not a clean boundary.",
    ],
    guides: [
      { href: "/docs/guides/migration-planning/", label: "Migration planning" },
      { href: "/docs/guides/community-detection/", label: "Community detection" },
      { href: "/docs/languages/", label: "Language coverage" },
    ],
    questions: [
      { href: "/questions/what-languages-does-rgctl-support/", label: "What languages are supported?" },
      { href: "/questions/can-rgctl-find-every-caller-before-a-refactor/", label: "Can it find every caller?" },
    ],
    limits: [
      "The migration schedule is a weighted decision aid, not a proof of extractability.",
      "Tier-2 language coverage is not the same depth as Tier-1.",
      "Dynamic behavior and runtime configuration need separate validation.",
    ],
  },
  {
    slug: "security-reachability",
    title: "Security reachability, not another dependency list",
    summary:
      "Connect advisories, package versions, affected symbols, and code paths to decide what is actually reachable.",
    problem:
      "A scanner can report that a vulnerable package exists. It cannot tell you whether first-party code reaches the vulnerable function, whether a sanitizer blocks the flow, or whether the finding deserves an exception.",
    approach: [
      "Resolve dependency versions and OSV advisories.",
      "Map affected symbols and call paths into the repository graph.",
      "Trace source-to-sink taint with sanitizer and rule handling.",
      "Emit an OpenVEX verdict and SARIF for code scanning.",
    ],
    outcomes: [
      "Fewer alerts that are only version matches.",
      "A machine-readable verdict for security review and CI.",
      "Explicit under-investigation states instead of false safety.",
    ],
    guides: [
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Single-advisory guide" },
      { href: "/docs/guides/vulnerability-reachability/", label: "Batch scanning and SARIF" },
      { href: "/docs/guides/hybrid-cpg/", label: "Hybrid CPG" },
    ],
    questions: [
      { href: "/questions/can-rgctl-assess-cve-reachability/", label: "Can rgctl assess CVE reachability?" },
      { href: "/questions/does-rgctl-send-my-code-anywhere/", label: "Does my code leave my machine?" },
    ],
    limits: [
      "Reflection, generated code, and unresolved external calls can hide a path.",
      "Shaded or bundled dependencies may need stubs or explicit configuration.",
      "A not-affected verdict is only as good as the graph and advisory data.",
    ],
  },
  {
    slug: "platform-engineering",
    title: "Code context for platform teams",
    summary:
      "Give every coding agent in the organization the same deterministic map of the repository.",
    problem:
      "Each agent session re-learns the codebase with grep and file reads. Results vary by prompt, context window, and which files happen to be opened. Platform teams cannot standardize an answer that is regenerated from scratch every time.",
    approach: [
      "Build a local graph once per repository.",
      "Expose the same CLI and JSON contract to Claude Code, Cursor, Codex, and other agents.",
      "Install the agent pack so tools route structural questions to the graph.",
      "Keep the graph current with update/watch and make staleness visible.",
    ],
    outcomes: [
      "A common evidence layer across assistants.",
      "Less repeated file reading and token spend.",
      "A local, auditable path for source-derived data.",
    ],
    guides: [
      { href: "/agents/", label: "Agent pack overview" },
      { href: "/docs/guides/agent-skill/", label: "Agent pack guide" },
      { href: "/docs/guides/watch-mode/", label: "Watch mode" },
    ],
    questions: [
      { href: "/questions/which-coding-agents-work-with-rgctl/", label: "Which agents work with rgctl?" },
      { href: "/questions/does-rgctl-send-my-code-anywhere/", label: "Does my code leave my machine?" },
    ],
    limits: [
      "A stale index produces confident wrong answers; status checks are mandatory.",
      "Agent data policies remain separate from rgctl's local analysis.",
      "MCP support depends on the client and current integration.",
    ],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug);
}
