export type ProjectDetail = {
  label: string;
  value: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: string;
  summary: string;
  description: string;
  tags: string[];
  details: ProjectDetail[];
  terminalTitle: string;
  terminalLines: string[];
  terminalNote: string;
  links: ProjectLink[];
  flow: string;
  flowNote: string;
  flowHint: string;
  readmeUrl: string;
  readmeLabel: string;
};

/**
 * Project pages for the rgctl family.
 *
 * The Mermaid diagrams mirror the `Flow` sections in each project README:
 *   migIQ/README.md
 *   pr-reviewer-agent/README.md
 * Keep the source in sync when those diagrams change.
 */
export const projects: Project[] = [
  {
    slug: "migiq",
    name: "migIQ",
    kind: "Migration harness",
    status: "Experimental",
    summary:
      "An experimental harness that chains rgctl analysis with agent skills to plan and execute legacy application migrations.",
    description:
      "rgctl builds the graph; migration skills gather requirements, write a plan, change code, generate tests, containerize, and deploy — interactively in Claude Code or as an autonomous migrator agent.",
    tags: ["5-phase workflow", "Claude Code skills", "npm package"],
    details: [
      {
        label: "Phases",
        value: "Analyze → Requirements → Plan → Execute → Report",
      },
      {
        label: "Skills",
        value:
          "mig-rgctl · mig-prompt-builder · mig-plan · mig-execute · mig-test-gen · mig-containerize · mig-deploy",
      },
      {
        label: "Examples",
        value:
          "Spring Boot → Quarkus · Java EE → Jakarta · Struts → Quarkus · .NET → 8 · Rails 5 → 7",
      },
      {
        label: "Requirements",
        value: "rgctl + Claude Code · Node.js 14+",
      },
    ],
    terminalTitle: "Try it",
    terminalLines: [
      "npx @rgctl/migiq -g",
      '# in Claude Code: /migiq "Migrate this Spring Boot app to Quarkus"',
    ],
    terminalNote:
      "Installs the migration skills for Claude Code. The run itself is driven by rgctl, so index the target repo first.",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/rgctl/migIQ",
        external: true,
        primary: true,
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/@rgctl/migiq",
        external: true,
      },
      {
        label: "Example migrations",
        href: "https://github.com/rgctl/migIQ/tree/main/examples",
        external: true,
      },
      {
        label: "Migration planning guide",
        href: "/docs/guides/migration-planning/",
      },
    ],
    flow: `flowchart LR
  A["1 · Analyze<br/>rgctl discover + mig-rgctl"] --> B["2 · Requirements<br/>mig-prompt-builder"]
  B --> C["3 · Plan<br/>mig-plan"]
  C --> D["4 · Execute<br/>mig-execute"]
  D --> E["5 · Report<br/>summary, metrics, next steps"]`,
    flowNote:
      "Five phases from graph to report. Test generation, containerization, and deployment are supporting skills that run during or after execution.",
    flowHint: "Scroll the diagram horizontally to see all five phases.",
    readmeUrl: "https://github.com/rgctl/migIQ#5-phase-migration-workflow",
    readmeLabel: "migIQ/README.md",
  },
  {
    slug: "pr-reviewer-agent",
    name: "PR Reviewer Agent",
    kind: "Review agent",
    status: "Reference deployment",
    summary:
      "An OpenCode + rgctl agent that reviews GitLab merge requests and GitHub pull requests with call-graph impact analysis.",
    description:
      "A webhook trigger clones the change, seeds a base graph in the workspace, and hands off to an agent running the rgctl-pr-reviewer-v2 skill. The agent writes IMPACT_REPORT.md and posts a short review back to the MR or PR.",
    tags: ["GitLab MRs", "GitHub App", "OpenShift"],
    details: [
      {
        label: "Forges",
        value: "GitLab MR webhooks · GitHub App PR events and @mentions",
      },
      {
        label: "Outputs",
        value: "IMPACT_REPORT.md · four-section review note",
      },
      {
        label: "Analysis",
        value: "rgctl review paths · optional blast-radius / policy check",
      },
      {
        label: "Deploy",
        value: "OpenShift · agent + trigger images · resource-capped pods",
      },
    ],
    terminalTitle: "Deploy it",
    terminalLines: [
      "./deploy/openshift/deploy.sh          # GitLab MR path",
      "./deploy/openshift/deploy.sh github   # GitHub App path",
    ],
    terminalNote:
      "Self-hosted on OpenShift. You need a cluster, GitLab or a GitHub App, and model credentials; the deployment README covers secrets, webhooks, and resource limits.",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/rgctl/pr-reviewer-agent",
        external: true,
        primary: true,
      },
      {
        label: "Deployment guide",
        href: "https://github.com/rgctl/pr-reviewer-agent/blob/main/deploy/openshift/README.md",
        external: true,
      },
      {
        label: "PR review guide",
        href: "/docs/guides/pr-review/",
      },
    ],
    flow: `flowchart LR
  F["GitLab MR / GitHub PR"] -->|webhook| T[Trigger]
  T -->|"clone + discover<br/>--with-limits"| A["OpenCode agent<br/>workspace + rgctl graph"]
  A -->|"rgctl review paths"| R["IMPACT_REPORT.md"]
  A -->|"posts review"| C["MR note / PR review"]`,
    flowNote:
      "One trigger and one agent. GitLab and GitHub differ only at the webhook entry point and the comment API.",
    flowHint: "Scroll the diagram horizontally to see the full flow.",
    readmeUrl: "https://github.com/rgctl/pr-reviewer-agent#flow",
    readmeLabel: "pr-reviewer-agent/README.md",
  },
  {
    slug: "rgctl-extras",
    name: "rgctl-extras",
    kind: "Skills and subagents",
    status: "Experimental",
    summary:
      "A catalog of task-specific skills, graph-native subagents, framework rule packs, and policy presets that compose with the rgctl JSON contract.",
    description:
      "Extras keeps fast-moving, opinionated content outside the core binary. It installs skills and subagents into Claude Code, Cursor, Codex, OpenCode, Gemini CLI, and the shared agents format — without patching rgctl at runtime.",
    tags: ["Skills", "Subagents", "Framework rules", "Policy presets"],
    details: [
      {
        label: "Catalog",
        value: "4 skills · 10 subagents · 4 framework rule packs · 3 policy presets",
      },
      {
        label: "Examples",
        value:
          "rgctl-onboard · rgctl-change-plan · rgctl-tests · rgctl-threat-analyzer · rgctl-migration-planner",
      },
      {
        label: "Adapters",
        value:
          "Claude Code · Cursor · Codex · OpenCode · Gemini CLI · shared .agents",
      },
      {
        label: "Requirements",
        value: "Node.js 18+ · rgctl binary on PATH",
      },
    ],
    terminalTitle: "Explore the catalog",
    terminalLines: [
      "npx @rgctl/extras@latest list",
      "npx @rgctl/extras@latest add rgctl-onboard",
      "npx @rgctl/extras@latest verify",
    ],
    terminalNote:
      "The installer is dependency-free and performs no network access during install; packs ship in the npm package. Extras is separate from the core binary.",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/rgctl/rgctl-extras",
        external: true,
        primary: true,
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/@rgctl/extras",
        external: true,
      },
      {
        label: "Core agent pack guide",
        href: "/docs/guides/agent-skill/",
      },
    ],
    flow: `flowchart LR
  C["Extras catalog<br/>skills · agents · rules · policies"] --> I["Install into adapter<br/>Claude / Cursor / Codex / OpenCode"]
  I --> A["Agent asks a focused question"]
  A --> R["rgctl -f json<br/>stable graph contract"]
  R --> O["Report, plan, tests, or review"]`,
    flowNote:
      "Extras owns the task-specific workflow and prompt; rgctl remains the graph engine and JSON contract.",
    flowHint: "Extras is an independent catalog, not part of the core binary.",
    readmeUrl: "https://github.com/rgctl/rgctl-extras#readme",
    readmeLabel: "rgctl-extras/README.md",
  },
  {
    slug: "rgctl-mcp",
    name: "rgctl-mcp",
    kind: "MCP server",
    status: "Standalone",
    summary:
      "A standalone Model Context Protocol server that exposes the installed rgctl binary to MCP clients over stdio or loopback HTTP.",
    description:
      "rgctl-mcp owns a repository registry, background indexing jobs, and client onboarding. It does not reimplement graph queries: each tool invokes rgctl through the versioned JSON CLI contract and reads graph artifacts from each repo's .rgctl/.",
    tags: ["MCP", "stdio + HTTP", "Repository registry", "Background jobs"],
    details: [
      {
        label: "Tools",
        value:
          "repos · status · query · impact · flow · insights · review · vuln · index · job",
      },
      {
        label: "Transport",
        value: "stdio by default · opt-in loopback HTTP with token authentication",
      },
      {
        label: "Index behavior",
        value: "Background full-profile discover · update · semantic-index · merge",
      },
      {
        label: "Install",
        value: "npx @rgctl/mcp init · doctor · serve --stdio",
      },
    ],
    terminalTitle: "Connect an MCP client",
    terminalLines: [
      "npx -y @rgctl/mcp@latest init",
      "npx -y @rgctl/mcp@latest doctor",
      "npx -y @rgctl/mcp@latest serve --stdio",
    ],
    terminalNote:
      "Requires an rgctl binary and a repository you are allowed to index. The server registers repos and launches indexing jobs; graph artifacts stay in {repo}/.rgctl/.",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/rgctl/rgctl-mcp",
        external: true,
        primary: true,
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/@rgctl/mcp",
        external: true,
      },
      {
        label: "Agent integrations",
        href: "/agents/",
      },
    ],
    flow: `flowchart LR
  A["MCP client<br/>Claude / Cursor / Codex"] -->|stdio or HTTP| M["rgctl-mcp"]
  M -->|spawn| R["rgctl binary"]
  R --> G[".rgctl/ graph"]
  M --> J["Registry + background jobs"]`,
    flowNote:
      "The MCP server is a client-facing gateway; rgctl stays the graph engine and the repo-local artifacts remain the source of truth.",
    flowHint: "Standalone project, not part of the rgctl core repository.",
    readmeUrl: "https://github.com/rgctl/rgctl-mcp#readme",
    readmeLabel: "rgctl-mcp/README.md",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

const showcaseIssueBody = `## Project

**Name:**

**Repository:**

## What it does

Tell us what you built and who it is for.

## How it uses rgctl

Which commands, outputs, or workflows does it rely on?

## Demo or screenshots

Links, a short recording, or a screenshot are welcome.

## Anything else

What should other people know before trying it?
`;

export const SHOWCASE_ISSUE_URL = `https://github.com/rgctl/rgctl/issues/new?${new URLSearchParams({
  title: "Project showcase: ",
  body: showcaseIssueBody,
}).toString()}`;

/** Opens the project data file on GitHub; contributors can propose a PR from there. */
export const SHOWCASE_PR_URL =
  "https://github.com/rgctl/rgctl-website/edit/main/src/lib/projects.ts";
