export type Question = {
  slug: string;
  question: string;
  title: string;
  description: string;
  shortAnswer: string;
  sections: { heading: string; body: string[] }[];
  agentPrompt?: string;
  agentResponse?: string;
  commands?: string[];
  guides?: { href: string; label: string }[];
  limitations: string[];
  related: { href: string; label: string }[];
};

export const questions: Question[] = [
  {
    slug: "what-is-rgctl",
    question: "What is rgctl?",
    title: "What is rgctl?",
    description:
      "rgctl is a local, open-source code knowledge graph that gives coding agents deterministic answers about callers, impact, data flow, security reachability, and migrations.",
    shortAnswer:
      "rgctl is a local, open-source code knowledge graph for coding agents. It indexes a repository once, then answers questions about callers, dependencies, impact, data flow, vulnerable paths, and migration order in compact JSON instead of making the agent read the whole codebase.",
    sections: [
      {
        heading: "What problem does it solve?",
        body: [
          "Coding agents are good at editing files and weak at knowing the whole system. A grep finds names; it does not prove which callers are reachable, which routes expose them, or which code can execute when a value changes.",
          "rgctl builds a typed graph from source and answers those questions with resolved symbols and edges. The agent gets a smaller, more reliable context than a pile of file dumps.",
        ],
      },
      {
        heading: "What makes it different?",
        body: [
          "It is not just a search index. rgctl includes blast radius over cyclic call graphs, CFG/PDG slices, dominance, taint and OSV reachability, clone detection, communities, centrality, migration planning, and temporal PR review.",
          "The graph is built locally with Rust and Tree-sitter. The source index does not need to be uploaded to a service for the core analysis.",
        ],
      },
      {
        heading: "Who is it for?",
        body: [
          "Developers using Claude Code, Cursor, Codex, or another coding agent; platform teams that want deterministic code context; security teams tracing reachability; and migration teams working across large or mixed-language estates.",
        ],
      },
    ],
    commands: [
      "curl -fsSL https://rgctl.io/install.sh | sh",
      "rgctl discover .",
      "rgctl install --skill --tools cursor,claude,codex",
    ],
    limitations: [
      "It is a code intelligence tool, not an autonomous refactoring platform.",
      "Dynamic dispatch, reflection, generated code, and unsupported languages can leave gaps.",
      "Results depend on a current index; check status and coverage before trusting a claim.",
    ],
    related: [
      { href: "/questions/does-rgctl-send-my-code-anywhere/", label: "Does my code leave my machine?" },
      { href: "/questions/which-coding-agents-work-with-rgctl/", label: "Which coding agents work with rgctl?" },
      { href: "/docs/guides/", label: "Feature guides" },
    ],
  },
  {
    slug: "does-rgctl-send-my-code-anywhere",
    question: "Does rgctl send my code anywhere?",
    title: "Does rgctl send my code anywhere?",
    description:
      "rgctl performs core indexing and graph analysis locally. Network access is limited to explicit operations such as OSV fetching, release downloads, or the agent's own model calls.",
    shortAnswer:
      "Not for core indexing or graph analysis. rgctl runs locally and writes its graph under .rgctl/. Network access happens only for explicit operations such as fetching OSV advisories, downloading releases, or when your coding agent sends context to its own model. Check your agent's data policy separately.",
    sections: [
      {
        heading: "What runs locally?",
        body: [
          "Indexing, graph queries, blast radius, CFG/PDG analysis, slicing, communities, metrics, clone detection, and local semantic indexing run on your machine. The default semantic embedder is an offline vocabulary projection.",
          "The graph is stored in .rgctl/ in the repository. Treat that directory as source-derived metadata and protect it according to your code-access policy.",
        ],
      },
      {
        heading: "When does rgctl use the network?",
        body: [
          "Commands such as OSV advisory fetching or release installation may call the network. Vulnerability workflows can be run with local OSV files or offline modes. The CLI itself does not upload the graph as part of a normal discover/query cycle.",
          "Your coding agent is a separate system. If you paste source or tool output into Claude Code, Cursor, Codex, or another hosted assistant, that assistant's data handling applies.",
        ],
      },
    ],
    commands: [
      "rgctl discover .",
      "rgctl -f json status",
      "rgctl -f json inventory --by lang",
    ],
    limitations: [
      "Local execution does not make an agent's model calls private.",
      "Review network behavior before running optional fetch/scan commands in an air-gapped environment.",
      "Generated .rgctl artifacts can contain source-derived metadata; do not commit them blindly.",
    ],
    related: [
      { href: "/questions/what-is-rgctl/", label: "What is rgctl?" },
      { href: "/docs/guides/vulnerability-reachability/", label: "Vulnerability reachability guide" },
    ],
  },
  {
    slug: "which-coding-agents-work-with-rgctl",
    question: "Which coding agents work with rgctl?",
    title: "Which coding agents work with rgctl?",
    description:
      "rgctl installs an agent pack for Cursor, Claude Code, Codex, Antigravity, and the shared agents format. The CLI and JSON output work with any agent that can run shell commands.",
    shortAnswer:
      "rgctl ships an agent pack for Cursor, Claude Code, Codex, Antigravity, and the shared .agents format. The CLI and stable JSON also work with any coding agent that can run shell commands and read stdout.",
    sections: [
      {
        heading: "What does the agent pack install?",
        body: [
          "The pack installs the rgctl skill plus review, vulnerability, and migration workflows. It teaches the agent when to query the graph instead of reading every file, and how to use the JSON envelope.",
          "Install is per repository, not global. Run it in the codebase you want the agent to understand.",
        ],
      },
      {
        heading: "Do I need an integration?",
        body: [
          "No. A plain terminal agent can run rgctl -f json and parse the result. The pack improves routing and guardrails, but the CLI is the stable interface.",
        ],
      },
    ],
    commands: [
      "cd your-repo",
      "rgctl install --skill --tools cursor,claude,codex,antigravity,agents",
      "rgctl discover .",
    ],
    limitations: [
      "The exact agent UI and permission model differ by client.",
      "The agent still needs the repository and a working rgctl binary on PATH.",
      "Supported client formats change; check the agent guide for current paths.",
    ],
    related: [
      { href: "/agents/", label: "Agent pack overview" },
      { href: "/docs/guides/agent-skill/", label: "Agent pack guide" },
    ],
  },
  {
    slug: "can-rgctl-find-every-caller-before-a-refactor",
    question: "Can rgctl find every caller before a refactor?",
    title: "Can rgctl find every caller before a refactor?",
    description:
      "rgctl resolves a symbol and walks upstream call edges to produce a ranked blast radius, including indirect callers and exposed entry points.",
    shortAnswer:
      "Yes, within the modeled call graph. rgctl resolves the target symbol and walks upstream call edges to produce a ranked impact set, including indirect callers and exposed entry points. It returns deterministic JSON that an agent can gate an edit on.",
    sections: [
      {
        heading: "How does it handle recursive call cycles?",
        body: [
          "At index time rgctl condenses mutually recursive calls into strongly connected components. Reachability then runs over the condensed graph, so a cycle does not hide callers or produce an infinite walk.",
        ],
      },
      {
        heading: "What does the result include?",
        body: [
          "The blast radius report includes direct and transitive callers, depth, impact-zone size, external entry points, and gatekeeping metrics. Depth can be bounded for a smaller, reviewable result.",
        ],
      },
    ],
    commands: [
      "rgctl discover .",
      "rgctl -f json blast-radius \"com.example.Service.price\" --depth 3",
      "rgctl -f json callers \"com.example.Service.price\" --depth 2",
    ],
    limitations: [
      "Every modeled caller, not every possible runtime caller.",
      "Dynamic dispatch, reflection, native code, and external services may be absent.",
      "The result is a set of affected components, not a unique execution path.",
    ],
    related: [
      { href: "/docs/guides/blast-radius-analysis/", label: "Blast radius guide" },
      { href: "/docs/algorithms/", label: "How blast radius works" },
    ],
  },
  {
    slug: "can-rgctl-review-a-pull-request",
    question: "Can rgctl review a pull request?",
    title: "Can rgctl review a pull request?",
    description:
      "rgctl review compares base and head graphs, scopes changes to git hunks, and produces call-path deltas and policy violations for a PR.",
    shortAnswer:
      "Yes. rgctl review compares base and head snapshots, scopes the change to git hunks, and reports call-path deltas, edge changes, and policy violations. The result can be used as a PR review aid or a CI gate.",
    sections: [
      {
        heading: "What is needed?",
        body: [
          "A base snapshot under .rgctl-base/ (or an artifact), a head snapshot at the PR revision, and compatible git refs. The review command can synthesize a head snapshot from the base plus changed files.",
        ],
      },
      {
        heading: "What does it report?",
        body: [
          "Changed symbols, added/removed/retargeted call edges, representative before/after call paths, unscored files, and policy findings classified as new, existing, resolved, or regression.",
        ],
      },
    ],
    commands: [
      "rgctl -f json review paths --base-ref origin/main --head-ref HEAD",
      "rgctl review check --policy-file policy.json",
    ],
    limitations: [
      "A compatible base snapshot is required.",
      "A policy that maps no real nodes can pass vacuously; verify the rules.",
      "Review output is evidence for a human, not a replacement for reading the change.",
    ],
    related: [
      { href: "/docs/guides/pr-review/", label: "PR review guide" },
      { href: "/docs/guides/ci-policy-checks/", label: "CI policy checks" },
    ],
  },
  {
    slug: "can-rgctl-find-dead-code",
    question: "Can rgctl find dead code?",
    title: "Can rgctl find dead code?",
    description:
      "rgctl performs graph-wide reachability from entry points and reports dead roots with confidence tiers, plus framework and reflection caveats.",
    shortAnswer:
      "Yes, with caveats. rgctl runs graph-wide reachability from entry points and reports dead roots with high, medium, and low confidence. Framework annotations, service locators, and database-named processes can make zero-reference code live, so review the findings before deleting.",
    sections: [
      {
        heading: "Why graph reachability?",
        body: [
          "Text search shows unused names. Reachability asks whether any modeled entry point can actually reach the symbol. That catches dead regions while preserving helpers used only by a framework handler.",
        ],
      },
      {
        heading: "What should I review?",
        body: [
          "Start with high-confidence findings and verify the symbol is not invoked by reflection, a service locator, a database row, a build step, or a framework convention. Treat public APIs as a separate review queue.",
        ],
      },
    ],
    commands: [
      "rgctl discover .",
      "rgctl dead-code",
      "rgctl -f json dead-code --confidence high",
    ],
    limitations: [
      "Entry-point modeling depends on language and framework coverage.",
      "Reflection, service locators, and data-driven invocation can produce false positives.",
      "Generated, test, and external code need separate treatment.",
    ],
    related: [
      { href: "/docs/guides/dead-code-detection/", label: "Dead code guide" },
    ],
  },
  {
    slug: "can-rgctl-assess-cve-reachability",
    question: "Can rgctl assess CVE reachability?",
    title: "Can rgctl assess CVE reachability?",
    description:
      "rgctl joins OSV advisories, dependency versions, affected symbols, and code paths to produce reachability verdicts, OpenVEX, and SARIF.",
    shortAnswer:
      "Yes. rgctl joins OSV advisories, lockfile versions, affected symbols, and modeled call paths to classify a finding as exploitable, not exploitable, not affected, or under investigation. It can emit OpenVEX for the decision and SARIF for code scanning.",
    sections: [
      {
        heading: "How is this different from a dependency scan?",
        body: [
          "A version match tells you the vulnerable package is present. Reachability asks whether first-party code can actually reach the vulnerable function, including through shaded JARs or vendored code when stubs are available.",
        ],
      },
      {
        heading: "What happens when the symbol is unknown?",
        body: [
          "The verdict ladder treats unspecified symbol coverage conservatively. An unresolved but reachable path becomes under investigation rather than a false not exploitable. Strict mode can escalate it.",
        ],
      },
    ],
    commands: [
      "rgctl vuln fetch",
      "rgctl vuln scan",
      "rgctl vuln analyze --osv advisory.json -f sarif",
    ],
    limitations: [
      "Reflection, generated code, and unresolved external calls can hide a path.",
      "Shaded or bundled dependencies may need stubs or explicit configuration.",
      "A not affected verdict is only as good as the modeled graph and advisory data.",
    ],
    related: [
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Single advisory guide" },
      { href: "/docs/guides/vulnerability-reachability/", label: "Batch scanning guide" },
    ],
  },
  {
    slug: "can-rgctl-generate-a-threat-model",
    question: "Can rgctl generate a threat model?",
    title: "Can rgctl generate a threat model?",
    description:
      "rgctl vuln threat-model builds a deterministic threat-model evidence pack with DFD edges, entry points, sinks, and STRIDE candidates from the code graph.",
    shortAnswer:
      "Yes. rgctl vuln threat-model builds a deterministic evidence pack from data-flow edges, entry points, sinks, call paths, dependency advisories, and known CVEs. It emits versioned JSON, Markdown, or Mermaid with DFD edges and STRIDE candidates. It is structural evidence for a security team or agent to review, not an LLM-generated claim.",
    sections: [
      {
        heading: "What is in the pack?",
        body: [
          "The pack records entry points, sinks, data-flow edges, trust boundaries, and STRIDE candidates with evidence references. When OSV/OpenVEX data is included, known CVEs and their reachability verdicts are part of the same evidence.",
          "You can render the same evidence as versioned JSON for automation, Markdown for review, or Mermaid for a data-flow diagram.",
        ],
      },
      {
        heading: "How is it generated?",
        body: [
          "The Rust binary builds the structure from the indexed graph and lazy CFG/PDG evidence. It does not ask a model to invent the threat model. An agent can then refine the business context while keeping the deterministic evidence references intact.",
        ],
      },
      {
        heading: "What should I trust?",
        body: [
          "Treat candidates as review leads with provenance, not as a certification. Runtime feature flags, deployment configuration, and systems outside the graph still need separate validation.",
        ],
      },
    ],
    commands: [
      "rgctl discover . --with-cfg --with-taint --with-security",
      "rgctl -f json vuln threat-model --offline > .rgctl/threat-model.json",
      "rgctl vuln threat-model --offline -o THREAT_MODEL.md",
    ],
    limitations: [
      "Structural evidence does not encode business criticality or runtime feature flags.",
      "Dynamic dispatch, reflection, and unresolved dependencies can leave gaps.",
      "STRIDE candidates need security review; a generated pack is not a certification.",
    ],
    related: [
      { href: "/questions/can-rgctl-assess-cve-reachability/", label: "Can rgctl assess CVE reachability?" },
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Vulnerability and OSV guide" },
      { href: "/docs/design/threat-model-generation/", label: "Threat-model design" },
    ],
  },
  {
    slug: "what-languages-does-rgctl-support",
    question: "What languages does rgctl support?",
    title: "What languages does rgctl support?",
    description:
      "rgctl supports 69 language plugins across deep Tier-1 analysis and broader Tier-2 tag coverage, including Java, Kotlin, COBOL, PL/I, TypeScript, Python, and Rust.",
    shortAnswer:
      "rgctl supports 69 language plugins: 24 Tier-1 plugins with deeper AST and program-analysis support, and 45 Tier-2 and mainframe plugins with broader structural coverage. Java, Kotlin, COBOL, PL/I, TypeScript, Python, and Rust are among the supported languages.",
    sections: [
      {
        heading: "Why tier the languages?",
        body: [
          "Depth is not equal across every language. Tier-1 plugins support the deepest extraction and analysis; Tier-2 plugins provide structural coverage without claiming the same CFG, PDG, or framework depth.",
        ],
      },
      {
        heading: "Where do I check coverage?",
        body: [
          "Use the languages page for the matrix, then verify the specific commands and analysis you need. A language can be listed while a particular framework or flow remains unsupported.",
        ],
      },
    ],
    commands: [
      "rgctl discover .",
      "rgctl -f json inventory --by lang",
      "rgctl status",
    ],
    limitations: [
      "Language coverage does not mean every framework or dynamic behavior is understood.",
      "Tier-2 is not equivalent to Tier-1 analysis depth.",
      "Always validate a high-stakes finding against source and tests.",
    ],
    related: [
      { href: "/docs/languages/", label: "Languages matrix" },
      { href: "/docs/tier-1-language-support/", label: "Tier-1 support" },
      { href: "/docs/tier-2-language-support/", label: "Tier-2 support" },
    ],
  },
];

const questionExtras: Record<
  string,
  { agentPrompt: string; agentResponse?: string; guides: { href: string; label: string }[] }
> = {
  "what-is-rgctl": {
    agentPrompt:
      "Index this repository and tell me which structural questions you can answer about it.",
    guides: [
      { href: "/docs/guides/discovering-and-indexing/", label: "Discovering and indexing" },
      { href: "/docs/guides/cli-command-reference/", label: "CLI command reference" },
    ],
  },
  "does-rgctl-send-my-code-anywhere": {
    agentPrompt:
      "Index this repository locally. Explain which commands touch the network and confirm what stays on my machine.",
    agentResponse:
      "I can do this locally. rgctl discover . parses the repository and writes .rgctl/; it does not upload source. rgctl status and graph queries read that local snapshot. Network access is limited to explicit operations such as release installation, rgctl vuln fetch/scan unless you use offline or local OSV files, and optional model-backed embedding. My own model calls are separate: I will not send source to a hosted model unless you ask.",
    guides: [
      { href: "/docs/guides/discovering-and-indexing/", label: "Discovering and indexing" },
      { href: "/security/", label: "Security and trust" },
    ],
  },
  "which-coding-agents-work-with-rgctl": {
    agentPrompt:
      "Install the rgctl agent pack for Claude Code, then show me how you would use the graph instead of reading whole files.",
    guides: [
      { href: "/docs/guides/agent-skill/", label: "Agent pack guide" },
      { href: "/agents/", label: "Agent overview" },
    ],
  },
  "can-rgctl-find-every-caller-before-a-refactor": {
    agentPrompt:
      "Before I change priceShoppingCart, use rgctl to find every caller and exposed endpoint in the blast radius. Show the evidence.",
    guides: [
      { href: "/docs/guides/blast-radius-analysis/", label: "Blast radius analysis" },
      { href: "/docs/guides/structured-query/", label: "Structured graph queries" },
    ],
  },
  "can-rgctl-review-a-pull-request": {
    agentPrompt:
      "Review the current PR with rgctl against main. Report changed call paths, retargeted calls, and any new policy violations.",
    guides: [
      { href: "/docs/guides/pr-review/", label: "Pull request review" },
      { href: "/docs/guides/ci-policy-checks/", label: "CI policy checks" },
    ],
  },
  "can-rgctl-find-dead-code": {
    agentPrompt:
      "Find high-confidence dead code in this repository. Separate safe deletions from framework- or reflection-wired code.",
    guides: [
      { href: "/docs/guides/dead-code-detection/", label: "Dead code detection" },
      { href: "/docs/guides/community-detection/", label: "Community detection" },
    ],
  },
  "can-rgctl-assess-cve-reachability": {
    agentPrompt:
      "Check CVE-2022-42004 in this repository with rgctl. Decide whether it is reachable and produce the evidence for an OpenVEX verdict.",
    guides: [
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Single-advisory analysis" },
      { href: "/docs/guides/vulnerability-reachability/", label: "Batch scanning and SARIF" },
    ],
  },
  "can-rgctl-generate-a-threat-model": {
    agentPrompt:
      "Generate a threat model for this repository. Keep the structural evidence and provenance, and separate business assumptions from graph facts.",
    guides: [
      { href: "/docs/design/threat-model-generation/", label: "Threat-model design" },
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Vulnerability and OSV analysis" },
    ],
  },
  "what-languages-does-rgctl-support": {
    agentPrompt:
      "Inspect this repository with rgctl, then tell me which language plugins are present and which are Tier-1 versus Tier-2.",
    guides: [
      { href: "/docs/languages/", label: "Languages matrix" },
      { href: "/docs/guides/discovering-and-indexing/", label: "Discovering and indexing" },
    ],
  },
};

export function getQuestion(slug: string): Question | undefined {
  const question = questions.find((item) => item.slug === slug);
  if (!question) return undefined;
  return { ...question, ...(questionExtras[slug] ?? {}) };
}
