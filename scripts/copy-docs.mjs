/**
 * Assemble website/content/docs for the static site.
 *
 * SSOT in this repo:
 *   - docs/guides/**  (user-facing feature guides)
 *
 * Pulled from the rgctl product repo (RGCTL_REPO):
 *   - other published docs (Introduction, user-guide, json-api, …)
 *   - AGENTS.md
 *   - scripts/install.sh and scripts/install.ps1
 *
 * Resolve product repo as:
 *   $RGCTL_REPO → ../rgctl → ../rbuilder
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const siteRoot = join(here, "..");
const localDocs = join(siteRoot, "docs");
const destDocs = join(siteRoot, "content/docs");
const publicDir = join(siteRoot, "public");

function resolveRgctlRepo() {
  const candidates = [
    process.env.RGCTL_REPO,
    join(siteRoot, "../rgctl"),
    join(siteRoot, "../rbuilder"),
  ].filter(Boolean);
  for (const c of candidates) {
    const abs = resolve(c);
    if (existsSync(join(abs, "docs")) || existsSync(join(abs, "AGENTS.md"))) {
      return abs;
    }
  }
  return null;
}

const rgctlRepo = resolveRgctlRepo();
if (rgctlRepo) {
  console.log(`[copy-docs] RGCTL_REPO=${rgctlRepo}`);
} else {
  console.warn(
    "[copy-docs] no RGCTL_REPO / ../rgctl / ../rbuilder — guides-only local docs",
  );
}

/** @param {string} srcRoot @param {string} destRoot @param {(rel: string, src: string) => boolean} filter */
function copyTree(srcRoot, destRoot, filter) {
  if (!existsSync(srcRoot)) return;
  mkdirSync(destRoot, { recursive: true });
  cpSync(srcRoot, destRoot, {
    recursive: true,
    filter: (src) => {
      const rel = relative(srcRoot, src);
      if (!rel) return true;
      return filter(rel, src);
    },
  });
}

function publishedDocFilter(rel, src) {
  if (rel.startsWith("internal")) return false;
  if (rel.startsWith("videos")) return false;
  if (rel === "languages" || rel.startsWith("languages/")) return false;
  if (rel === "releases" || rel.startsWith("releases/")) return false;
  // Guides SSOT is local — skip when copying from product repo
  if (rel === "guides" || rel.startsWith("guides/")) return false;
  if (statSync(src).isDirectory()) return true;
  return (
    src.endsWith(".md") ||
    src.endsWith(".txt") ||
    /\.(png|jpg|jpeg|gif|svg|webp)$/i.test(src)
  );
}

function guideFilter(rel, src) {
  if (statSync(src).isDirectory()) return true;
  return (
    src.endsWith(".md") ||
    src.endsWith(".txt") ||
    /\.(png|jpg|jpeg|gif|svg|webp)$/i.test(src)
  );
}

if (existsSync(destDocs)) {
  rmSync(destDocs, { recursive: true, force: true });
}
mkdirSync(destDocs, { recursive: true });

// 1) Local guides SSOT
const localGuides = join(localDocs, "guides");
if (existsSync(localGuides)) {
  copyTree(localGuides, join(destDocs, "guides"), guideFilter);
  console.log("[copy-docs] docs/guides → content/docs/guides");
} else {
  console.warn("[copy-docs] missing docs/guides/");
}

// 2) Other published docs from product repo (or leftover local docs/)
if (rgctlRepo) {
  copyTree(join(rgctlRepo, "docs"), destDocs, publishedDocFilter);
  console.log("[copy-docs] product docs/ → content/docs (incl. design/, excl. guides/internal/…)");
} else if (existsSync(localDocs)) {
  copyTree(localDocs, destDocs, (rel, src) => {
    if (rel === "guides" || rel.startsWith("guides/")) return false;
    return publishedDocFilter(rel, src);
  });
}

// 2b) Website-owned design snapshots (ensures CI does not depend on an
// unmerged product-repo docs change for pages linked from the algorithms page).
const localDesign = join(localDocs, "design");
if (existsSync(localDesign)) {
  copyTree(localDesign, join(destDocs, "design"), publishedDocFilter);
  console.log("[copy-docs] docs/design → content/docs/design");
}

// AGENTS.md
const agentsCandidates = [
  rgctlRepo ? join(rgctlRepo, "AGENTS.md") : null,
  join(siteRoot, "AGENTS.md"),
].filter(Boolean);
for (const agents of agentsCandidates) {
  if (existsSync(agents)) {
    cpSync(agents, join(destDocs, "AGENTS.md"));
    console.log(`[copy-docs] ${relative(siteRoot, agents)} → content/docs/AGENTS.md`);
    break;
  }
}

// Installers
if (rgctlRepo) {
  for (const name of ["install.sh", "install.ps1"]) {
    const installer = join(rgctlRepo, "scripts", name);
    if (existsSync(installer)) {
      cpSync(installer, join(publicDir, name));
      console.log(`[copy-docs] ${installer} → public/${name}`);
    }
  }
}

const llmsTxt = `# rgctl

> Open-source code knowledge graph for LLM agents. Index once (\`discover\`), then query compact JSON — callers, blast radius, CFG/PDG slices, communities, semantic search, OSV reachability, lossless CST write-back, and migration planning.

Website: https://rgctl.io/
Repository: https://github.com/rgctl/rgctl
Website source: https://github.com/rgctl/rgctl-website
Install: \`curl -fsSL https://rgctl.io/install.sh | sh\`

## Capabilities

- Typed code knowledge graph across 69 language plugins: 24 Tier-1 custom AST plugins (Bash, C, C++, C#, Dart, Elixir, ERB, Go, Groovy, HCL, Java, JavaScript, Kotlin, Lua, Markdown, PHP, Puppet, Python, Ruby, Rust, Scala, SQL, Swift, TypeScript) and 45 Tier-2 & Mainframe plugins (Ada, Apex, Clojure, CMake, COBOL, CSS, CUDA, D, Emacs Lisp, Elm, Erlang, Fortran, F#, GDScript, Gleam, GLSL, GraphQL, Haskell, HTML, JCL, JSON, Julia, Makefile, MATLAB, Nix, Objective-C, OCaml, Odin, Pascal/Delphi, Perl, PL/I, PowerShell, Prisma, Protocol Buffers, R, Racket, Scheme, Solidity, Starlark, Svelte, TOML, Verilog/SystemVerilog, VHDL, YAML, Zig)
- Structured queries: \`find\`, \`callers\`, \`callees\`, \`relations\`, \`inventory\`, \`diff\`
- Blast radius; Fast-Leiden communities; PageRank / sampled betweenness ($K=512$) / HyperBall harmonic metrics; git churn (\`discover --with-git\`, \`metrics --churn\`)
- Hybrid CPG / CFG / PDG: \`rgctl slice\` builds single-function CFG/PDG lazily on demand; \`discover --with-cfg\` pre-builds the full repo archive (\`.rgctl/analysis/cfg_pdg.archive.bin\`)
- Cross-language MRO (\`relations -e overrides\`), SCIP overlay (\`discover --scip\`), frameworks / DI routes
- Lossless Red-Green CST streams (\`discover --lossless\` → \`source.rgcs.bin\` + \`trivia.rgct.bin\`) and byte-exact \`rgctl writeback\` (\`verify\`, \`export\`, \`patch\`)
- Semantic search over functions and docs (three embedder families: compiled vocab, sign-hash, neural ONNX/code-daemon; 1-bit SimHash + optional diffusion + late fusion)
- OSV / vuln reachability, OpenVEX PURLs, and SARIF 2.1.0 (\`rgctl vuln fetch|scan|analyze|triage\`, \`rgctl deps check\`, \`-f sarif\`)
- Agent pack via \`rgctl install --skill\` (core \`rgctl\` + \`/rgctl:review\` · \`/rgctl:vuln\` · \`/rgctl:migrate\`)

## CLI (JSON-first)

- \`rgctl discover .\` — index repo → \`.rgctl/\` (optional \`--with-git\`, \`--scip <PATH.scip>\`, \`--with-cfg\`, \`--with-universe\`, \`--lossless\`)
- \`rgctl update\` / \`rgctl watch\` / \`rgctl merge\` — incremental refresh, file watch, multi-repo park-and-resolve
- \`rgctl -f json find|callers|callees|relations|inventory|blast-radius|cpg|slice|metrics|status|diff\`
- \`rgctl relations <SYM> -e overrides\` / \`rgctl relations <FILE> -e cochangeswith\`
- \`rgctl metrics --pagerank\` / \`--churn\` / \`--communities\`
- \`rgctl slice <FILE> --line <N> --variable <VAR>\` — lazy CFG/PDG (optional \`--with-alias\`, \`--taint\`)
- \`rgctl clones --mode exact|bloom|fragment\` — Type 1–4 (SESE + 1-WL fragment)
- \`rgctl writeback verify|export|patch\` — lossless source verification, reconstruction, and span-safe refactoring
- \`rgctl semantic index\` / \`rgctl semantic query\`
- \`rgctl review paths\` / \`rgctl review check\` (PR gates; \`pr-check\` is a compatibility alias)
- \`rgctl check --policy policy.toml\` — declarative architectural policy enforcement
- \`rgctl completions <bash|zsh|fish|elvish|powershell>\` — shell completion script generation

## Questions

### What is rgctl?
rgctl is a local, open-source code knowledge graph for coding agents. It indexes a repository once, then answers caller, impact, data-flow, security-reachability, and migration questions in compact JSON.
Canonical: https://rgctl.io/questions/what-is-rgctl/

### Does rgctl send my code anywhere?
Core indexing and graph analysis run locally. Network access is used only for explicit operations such as OSV fetching, release downloads, or the agent's own model calls.
Canonical: https://rgctl.io/questions/does-rgctl-send-my-code-anywhere/

### Which coding agents work with rgctl?
rgctl ships an agent pack for Cursor, Claude Code, Codex, Antigravity, and the shared .agents format. The CLI and JSON also work with any agent that can run shell commands.
Canonical: https://rgctl.io/questions/which-coding-agents-work-with-rgctl/

### Can rgctl find every caller before a refactor?
Within the modeled call graph, yes. rgctl resolves the symbol and walks upstream call edges, including indirect callers and exposed entry points. Dynamic dispatch and external code may be incomplete.
Canonical: https://rgctl.io/questions/can-rgctl-find-every-caller-before-a-refactor/

### All questions

- https://rgctl.io/questions/what-is-rgctl/
- https://rgctl.io/questions/does-rgctl-send-my-code-anywhere/
- https://rgctl.io/questions/which-coding-agents-work-with-rgctl/
- https://rgctl.io/questions/can-rgctl-find-every-caller-before-a-refactor/
- https://rgctl.io/questions/can-rgctl-review-a-pull-request/
- https://rgctl.io/questions/can-rgctl-find-dead-code/
- https://rgctl.io/questions/can-rgctl-assess-cve-reachability/
- https://rgctl.io/questions/can-rgctl-generate-a-threat-model/
- https://rgctl.io/questions/what-languages-does-rgctl-support/
- https://rgctl.io/questions/

## Algorithms and design

The algorithms page maps the source-to-graph pipeline and each analysis layer to its algorithm, implementation, CLI, limits, and design document.

- https://rgctl.io/docs/algorithms/
- https://rgctl.io/docs/design/
- https://rgctl.io/docs/analysis-architecture/
- https://rgctl.io/docs/graph-storage-architecture/

### Key design documents

- https://rgctl.io/docs/design/tier1-callable-identity/
- https://rgctl.io/docs/design/scip-overlay-design/
- https://rgctl.io/docs/design/call-bindings/
- https://rgctl.io/docs/design/framework-extraction-design/
- https://rgctl.io/docs/design/blast-radius-design/
- https://rgctl.io/docs/design/dependency-cycles-design/
- https://rgctl.io/docs/design/cfg-design/
- https://rgctl.io/docs/design/dominance-design/
- https://rgctl.io/docs/design/pdg-design/
- https://rgctl.io/docs/design/program-slicing-design/
- https://rgctl.io/docs/design/hybrid-cpg-plan/
- https://rgctl.io/docs/design/taint-analysis-design/
- https://rgctl.io/docs/design/threat-model-generation/
- https://rgctl.io/docs/design/dead-code-design/
- https://rgctl.io/docs/design/complexity-metrics-design/
- https://rgctl.io/docs/design/clone-detection-design/
- https://rgctl.io/docs/design/semantic-search-design/
- https://rgctl.io/docs/design/migration-planner-design/
- https://rgctl.io/docs/design/ci-policy-checks-design/
- https://rgctl.io/docs/design/graph-diff-design/
- https://rgctl.io/docs/design/co-change-design/
- https://rgctl.io/docs/design/multi-repo-merge-design/
- https://rgctl.io/docs/design/incremental-watch-design/
- https://rgctl.io/docs/design/lossless-writeback-architecture/
- https://rgctl.io/docs/design/value-origins/
- https://rgctl.io/docs/design/local-value-flow/
- https://rgctl.io/docs/design/environment-flow/

## Guides

- https://rgctl.io/docs/guides/
- https://rgctl.io/docs/guides/cli-command-reference/
- https://rgctl.io/docs/guides/discovering-and-indexing/
- https://rgctl.io/docs/guides/agent-skill/
- https://rgctl.io/docs/guides/dependency-injection-and-frameworks/
- https://rgctl.io/docs/guides/blast-radius-analysis/
- https://rgctl.io/docs/guides/hybrid-cpg/
- https://rgctl.io/docs/guides/program-slicing/
- https://rgctl.io/docs/guides/clone-detection/
- https://rgctl.io/docs/guides/dead-code-detection/
- https://rgctl.io/docs/guides/community-detection/
- https://rgctl.io/docs/guides/vulnerability-reachability/
- https://rgctl.io/docs/guides/vulnerability-and-osv-analysis/
- https://rgctl.io/docs/guides/migration-planning/

## Projects

- https://rgctl.io/projects/migiq/
- https://rgctl.io/projects/pr-reviewer-agent/
- https://rgctl.io/projects/rgctl-extras/
- https://rgctl.io/projects/rgctl-mcp/
- https://rgctl.io/projects/

## Reference & Architecture

- https://rgctl.io/docs/glossary/
- https://rgctl.io/security/
- https://rgctl.io/docs/user-guide/
- https://rgctl.io/docs/json-api/
- https://rgctl.io/docs/policy-format/
- https://rgctl.io/docs/languages/
- https://rgctl.io/docs/analysis-architecture/
- https://rgctl.io/docs/graph-storage-architecture/
- https://rgctl.io/docs/design/

## Optional

- https://rgctl.io/docs/contributor-checklist/
- https://rgctl.io/docs/tier-1-language-support/
- https://rgctl.io/docs/tier-2-language-support/
- https://rgctl.io/llms.txt
`;

writeFileSync(join(publicDir, "llms.txt"), llmsTxt, "utf8");
console.log("[copy-docs] wrote public/llms.txt");
