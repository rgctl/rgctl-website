export type ComparisonRow = {
  capability: string;
  rgctl: string;
  other: string;
};

export type Comparison = {
  slug: string;
  title: string;
  competitor: string;
  competitorUrl: string;
  summary: string;
  shortAnswer: string;
  rows: ComparisonRow[];
  chooseOther: string[];
  chooseRgctl: string[];
  note: string;
};

export const comparisons: Comparison[] = [
  {
    slug: "grep",
    title: "rgctl vs grep and ripgrep",
    competitor: "grep / ripgrep",
    competitorUrl: "https://github.com/BurntSushi/ripgrep",
    summary: "Text search is fast and universal. It does not know what a match means.",
    shortAnswer:
      "Use grep or ripgrep when you need to find text fast. Use rgctl when you need to know whether a symbol is called, what reaches it, what breaks if it changes, or whether a vulnerable path is real. They solve different problems and can be used together.",
    rows: [
      { capability: "Find a string or regex", rgctl: "Secondary", other: "Primary strength" },
      { capability: "Resolve a symbol to one definition", rgctl: "Typed graph query", other: "Text heuristics" },
      { capability: "Walk callers and callees", rgctl: "Yes, over modeled edges", other: "No" },
      { capability: "Blast radius across cycles", rgctl: "SCC-condensed reachability", other: "No" },
      { capability: "Control/data dependence", rgctl: "CFG/PDG analysis", other: "No" },
      { capability: "Works on any file type", rgctl: "Language-dependent", other: "Yes" },
    ],
    chooseOther: [
      "You need a quick answer in an unfamiliar file.",
      "You are searching logs, configuration, or prose.",
      "The language is not supported by rgctl's graph.",
    ],
    chooseRgctl: [
      "You need to know what calls a symbol before changing it.",
      "You need external entry points and impact, not a match count.",
      "You want compact structured output for an agent.",
    ],
    note: "grep and ripgrep are general-purpose text tools, not code-intelligence products. The comparison is about the job, not product quality.",
  },
  {
    slug: "lsp",
    title: "rgctl vs an LSP / IDE",
    competitor: "LSP and IDE navigation",
    competitorUrl: "https://microsoft.github.io/language-server-protocol/",
    summary: "Your editor is excellent at the symbol in front of you. rgctl is built for repository-wide and agent-facing questions.",
    shortAnswer:
      "An LSP gives type-aware navigation inside your editor: definition, references, rename, and diagnostics for one language. rgctl adds repository-wide reachability, CFG/PDG slices, security reachability, temporal review, and compact JSON for agents. Use both.",
    rows: [
      { capability: "Go to definition / find references", rgctl: "Graph query", other: "Primary strength" },
      { capability: "Types and completion", rgctl: "Not an editor protocol", other: "Primary strength" },
      { capability: "Repository-wide impact", rgctl: "Yes", other: "Limited to editor queries" },
      { capability: "CFG/PDG slicing", rgctl: "Yes", other: "No" },
      { capability: "Temporal PR diff", rgctl: "Yes", other: "No" },
      { capability: "Agent-readable JSON", rgctl: "Yes", other: "Indirect" },
    ],
    chooseOther: [
      "You are editing code and need completion or diagnostics.",
      "You need language-server-level type resolution inside the IDE.",
    ],
    chooseRgctl: [
      "You need an impact set across the repository, not one editor query.",
      "You need structured evidence for an agent or CI.",
      "You need security, migration, or temporal review.",
    ],
    note: "rgctl does not replace an editor. It is a repository-scale analysis layer that can consume LSP/SCIP-style information where supported.",
  },
  {
    slug: "codebase-memory-mcp",
    title: "rgctl vs Codebase Memory MCP",
    competitor: "Codebase Memory (CBM)",
    competitorUrl: "https://deusdata.github.io/codebase-memory-mcp/",
    summary: "Both build a local graph. CBM is MCP-first; rgctl is deeper on program analysis.",
    shortAnswer:
      "Codebase Memory is an open-source, local MCP server with a broad client surface, code/docs/infrastructure graph, and a visual Lens. rgctl is CLI/JSON- and agent-pack-oriented, with deeper CFG/PDG, dominance, slicing, taint, OSV reachability, and migration analysis. Choose based on whether you need MCP breadth or program-analysis depth.",
    rows: [
      { capability: "Primary interface", rgctl: "CLI + JSON + agent pack", other: "MCP server + CLI" },
      { capability: "Local execution", rgctl: "Yes", other: "Yes" },
      { capability: "License", rgctl: "MIT", other: "MIT" },
      { capability: "Documentation + infrastructure graph", rgctl: "Markdown guide + code graph", other: "Explicit docs/infra support" },
      { capability: "Visual explorer", rgctl: "Dashboard", other: "CBM Lens (open beta)" },
      { capability: "CFG/PDG/dominance/slicing", rgctl: "Core design focus", other: "Not the documented focus" },
      { capability: "Taint + OSV/OpenVEX + SARIF", rgctl: "Yes", other: "Not the documented focus" },
      { capability: "Migration planner", rgctl: "Yes", other: "Not the documented focus" },
    ],
    chooseOther: [
      "You want an MCP-first server with a very broad client installation matrix.",
      "You need the documented code + docs + infrastructure graph in one local MCP surface.",
      "You want CBM Lens as the primary visual workspace.",
    ],
    chooseRgctl: [
      "You need deeper intra-procedural and security analysis.",
      "You want CLI/JSON workflows, CI gates, and migration evidence.",
      "You need the 69-language and mainframe coverage story.",
    ],
    note: "Competitor details are from the public CBM page checked 2026-12-02. Verify current capabilities before choosing.",
  },
  {
    slug: "graphify",
    title: "rgctl vs Graphify",
    competitor: "Graphify",
    competitorUrl: "https://graphify.com/",
    summary: "Graphify is a shared hosted/self-run graph with strong distribution. rgctl is local, MIT, and analysis-heavy.",
    shortAnswer:
      "Graphify presents a shared context graph for agents and developers, with cloud and self-run options, many assistant integrations, and public adoption metrics. rgctl is a local, MIT-licensed graph with deeper static analysis and a CLI/JSON/agent-pack interface. Choose Graphify for a managed shared graph; choose rgctl for local depth and program-analysis evidence.",
    rows: [
      { capability: "Hosted shared graph", rgctl: "No hosted service in this repo", other: "Yes" },
      { capability: "Local / self-run graph", rgctl: "Yes", other: "Yes, open-source engine" },
      { capability: "License", rgctl: "MIT", other: "Apache 2.0 for the open-source engine" },
      { capability: "Cross-repo shared context", rgctl: "Merge support", other: "Product focus" },
      { capability: "Assistant integrations", rgctl: "Agent pack + JSON", other: "20+ documented assistants" },
      { capability: "Program-analysis depth", rgctl: "CFG/PDG/slices/taint/OSV", other: "Not the documented focus" },
      { capability: "Public adoption proof", rgctl: "Early project", other: "Large public metrics" },
    ],
    chooseOther: [
      "You want a managed shared graph across teams and repositories.",
      "You need the broadest assistant integration surface today.",
      "Hosted collaboration matters more than local-only analysis.",
    ],
    chooseRgctl: [
      "You want local, MIT, auditable analysis.",
      "You need CFG/PDG, security reachability, and migration evidence.",
      "You want a CLI/JSON interface rather than a hosted workspace.",
    ],
    note: "Graphify metrics and capabilities are from its public page checked 2026-12-02. Do not treat them as independent benchmarks.",
  },
  {
    slug: "moderne",
    title: "rgctl vs Moderne",
    competitor: "Moderne",
    competitorUrl: "https://moderne.ai/",
    summary: "Moderne automates estate-wide code change. rgctl gives agents analysis and evidence.",
    shortAnswer:
      "Moderne is an enterprise platform for deterministic, estate-wide code changes using OpenRewrite recipes and a lossless semantic tree. rgctl is a local code graph for analysis, impact, security reachability, and migration planning. They are complementary: rgctl helps decide what to change and why; Moderne helps execute a standardized change across many repositories.",
    rows: [
      { capability: "Estate-wide automated refactoring", rgctl: "Not the product", other: "Core product" },
      { capability: "Deterministic recipes", rgctl: "Policy/migration plans", other: "OpenRewrite recipes" },
      { capability: "Code graph / impact evidence", rgctl: "Core product", other: "Part of the platform" },
      { capability: "Local CLI analysis", rgctl: "Yes", other: "Platform-first" },
      { capability: "Enterprise case studies", rgctl: "None yet", other: "Public case studies" },
      { capability: "Agent-facing JSON", rgctl: "Yes", other: "Platform/agent tooling" },
    ],
    chooseOther: [
      "You need to execute a standardized change across a large Java estate.",
      "You need OpenRewrite recipes, enterprise governance, and vendor support.",
    ],
    chooseRgctl: [
      "You need local analysis and evidence before changing code.",
      "You want an agent-readable graph without adopting a platform.",
      "You are working across languages beyond the JVM.",
    ],
    note: "This is not a feature parity claim. Moderne is an enterprise refactoring platform; rgctl is a local code-intelligence layer.",
  },
  {
    slug: "code-graph-rag",
    title: "rgctl vs Code-Graph-RAG",
    competitor: "Code-Graph-RAG",
    competitorUrl: "https://code-graph-rag.com/",
    summary: "Code-Graph-RAG focuses on graph edit transactions for monorepos. rgctl focuses on analysis and evidence.",
    shortAnswer:
      "Code-Graph-RAG presents an IDE-like graph edit algebra: resolve, transform, inspect the delta, verify, and commit or revert. rgctl focuses on understanding the graph: callers, blast radius, CFG/PDG, taint, OSV reachability, communities, migration, and review gates. Choose Code-Graph-RAG for transactional graph edits; choose rgctl for analysis breadth and security/migration evidence.",
    rows: [
      { capability: "Graph edit transactions / undo", rgctl: "Writeback for source, not a general edit algebra", other: "Core product" },
      { capability: "Monorepo focus", rgctl: "Multi-language graph", other: "Explicit focus" },
      { capability: "CFG/PDG/slicing/taint", rgctl: "Core design focus", other: "Not the documented focus" },
      { capability: "OSV/OpenVEX/SARIF", rgctl: "Yes", other: "Not the documented focus" },
      { capability: "Migration planning", rgctl: "Yes", other: "Legacy modernization use case" },
      { capability: "Pilot/ROI funnel", rgctl: "No sales funnel yet", other: "Pilot, assessment, ROI" },
    ],
    chooseOther: [
      "You want an agent to perform verified graph edits with transactions.",
      "You need a monorepo-specific pilot and enterprise services.",
    ],
    chooseRgctl: [
      "You need analysis, security reachability, and migration evidence.",
      "You want a local MIT CLI with broad language coverage.",
      "You need review gates and JSON output for existing agents.",
    ],
    note: "Competitor details are from the public Code-Graph-RAG page checked 2026-12-02. Verify current capabilities before choosing.",
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((comparison) => comparison.slug === slug);
}
