import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Algorithms and implementations",
  description:
    "How rgctl turns source code into a queryable graph, computes blast radius, communities, centrality, slices, taint reachability, and migration plans, and where to find the engineering designs.",
  alternates: { canonical: "/docs/algorithms/" },
  ...socialMetadata({
    title: "rgctl algorithms and implementations",
    description:
      "A map of rgctl's extraction, graph storage, reachability, program analysis, security, and migration algorithms — with engineering design links.",
    path: "/docs/algorithms/",
    type: "article",
  }),
};

type Layer = {
  title: string;
  question: string;
  answer: string;
  algorithm: string;
  implementation: string;
  cli: string;
  limits: string;
  docs: { href: string; label: string }[];
};

const layers: Layer[] = [
  {
    title: "Extraction and indexing",
    question: "How does source code become a graph?",
    answer:
      "A single Tree-sitter parse per file feeds a Rayon worker pool. The workers emit typed nodes and edges, content hashes, and an optional procedural payload into a columnar snapshot. The graph is built once and queried later.",
    algorithm:
      "Tree-sitter AST walk → normalized symbols and relationships → file and content digests → segmented external sort → columnar snapshot.",
    implementation:
      "rgctl-extraction, rgctl-graph, language crates, tree-sitter grammars.",
    cli: "rgctl discover ., rgctl update, rgctl merge",
    limits:
      "Language coverage and extraction depth vary by plugin. Generated code, unresolved dynamic calls, and unsupported frameworks need explicit checks.",
    docs: [
      { href: "/docs/analysis-architecture/", label: "Analysis architecture" },
      { href: "/docs/graph-storage-architecture/", label: "Graph storage" },
    ],
  },
  {
    title: "Graph storage and topology",
    question: "How are millions of nodes queried without loading everything?",
    answer:
      "The snapshot is mmap'd and projected into dense CSR arrays. Queries use typed edge sub-slices and compact node rows; cold strings and procedural payloads are fetched only when a result needs them.",
    algorithm:
      "Columnar snapshot → dense u32 vertex indexing → bidirectional CSR → typed edge binary search → on-demand cold metadata.",
    implementation:
      "rgctl-graph columnar snapshot and CSR; StructuralTopology, CodeGraphCsr, FlatGraphIndex.",
    cli: "rgctl status, rgctl find, rgctl callers, rgctl diff",
    limits:
      "The public design docs currently use multiple names for snapshot versions. Treat the engineering documents as the source of truth and reconcile the version labels.",
    docs: [
      { href: "/docs/graph-storage-architecture/", label: "Storage architecture" },
      { href: "/docs/design/csr-topology-architecture/", label: "CSR topology" },
    ],
  },
  {
    title: "Blast radius and reachability",
    question: "How does it find every caller, even through recursive cycles?",
    answer:
      "A discover-time Kosaraju pass condenses strongly connected components into a DAG. A query then uses SCC reachability, a depth-bounded BFS, or a precomputed bitset path, depending on depth and policy options.",
    algorithm:
      "Kosaraju SCC condensation → condensed call DAG → bitset/BFS reachability → depth filter → impact metrics.",
    implementation:
      "rgctl-analysis blast_radius_scc.rs, blast_engine_snapshot.rs; CLI blast_radius.rs.",
    cli: "rgctl blast-radius <symbol> [--depth N] [--with-slices]",
    limits:
      "Cycles are collapsed for reachability, so the result is a set of affected SCCs and callers, not a unique execution path. Dynamic dispatch and external code may be incomplete.",
    docs: [
      { href: "/docs/design/blast-radius-design/", label: "Blast radius design" },
      { href: "/docs/guides/blast-radius-analysis/", label: "Blast radius guide" },
    ],
  },
  {
    title: "Graph centrality and metrics",
    question: "How does it rank load-bearing code?",
    answer:
      "PageRank power iteration, Brandes betweenness (exact for small graphs, sampled for large ones), HyperBall harmonic closeness, and git churn provide complementary rankings. Test and generated nodes are filtered by role.",
    algorithm:
      "Pull-based CSR PageRank (damping 0.85) → degree-stratified betweenness sampling (K=512 above 500 nodes) → exact bitset or HyperLogLog HyperBall → churn weighting.",
    implementation:
      "rgctl-analysis centrality.rs, centrality_approx.rs, git_churn.rs; CLI metrics.rs.",
    cli: "rgctl metrics [--pagerank] [--betweenness] [--communities] [--churn]",
    limits:
      "Sampled betweenness and HyperLogLog harmonic values are approximations. PageRank uses fewer iterations above 500k nodes. Churn depends on available git history.",
    docs: [
      { href: "/docs/design/graph-metrics-design/", label: "Graph metrics design" },
      { href: "/docs/guides/graph-metrics/", label: "Graph metrics guide" },
    ],
  },
  {
    title: "Community detection",
    question: "How are architecture boundaries inferred?",
    answer:
      "The graph is stripped of ubiquitous utility hubs, then Fast-Leiden performs local moving, connected refinement, and coarsening. Labels are heuristic, derived from package and symbol token frequency.",
    algorithm:
      "μ+4σ hub stripping → Fast-Leiden (local move → BFS connected refinement → coarsen) → modularity convergence → heuristic labels.",
    implementation:
      "rgctl-analysis community.rs, community_label.rs; dashboard community exports.",
    cli: "rgctl communities list|label, rgctl inventory --by community, rgctl metrics --communities",
    limits:
      "Communities are a modularity partition, not ground-truth domains. Labels can be noisy, and hub stripping changes the partition. Treat boundaries as hypotheses, not facts.",
    docs: [
      { href: "/docs/design/community-query-and-naming-plan/", label: "Community design" },
      { href: "/docs/guides/community-detection/", label: "Community guide" },
    ],
  },
  {
    title: "CFG, dominance and PDG",
    question: "How does it reason about individual functions?",
    answer:
      "Each function is lowered into basic blocks and typed control-flow edges. A Cooper–Harvey–Kennedy dominator tree and reverse-CFG post-dominators provide control dependence; reaching definitions provide statement-level data dependence.",
    algorithm:
      "AST lowering → CFG basic blocks and edges → CHK immediate dominators/frontiers → reverse-CFG post-dominance → lexical-scope reaching definitions → PDG.",
    implementation:
      "rgctl-analysis cfg.rs, dominance.rs, pdg.rs, dataflow.rs, cfg_pdg_archive.rs.",
    cli: "rgctl inspect <symbol> cfg|dom|pdg, rgctl discover --with-cfg, rgctl cpg",
    limits:
      "Data dependence uses lexical (name, scope_id) definitions. Aliasing, reflection, native code, exceptions, and dynamic dispatch can require manual review.",
    docs: [
      { href: "/docs/design/cfg-design/", label: "CFG design" },
      { href: "/docs/design/dominance-design/", label: "Dominance design" },
      { href: "/docs/design/pdg-design/", label: "PDG design" },
    ],
  },
  {
    title: "Program slicing and hybrid CPG",
    question: "How does it isolate the statements that matter?",
    answer:
      "Program slices traverse PDG data and control edges backward or forward from a statement and variable. Optional alias expansion, taint, and interprocedural traversal extend the slice without dumping the whole file.",
    algorithm:
      "Criterion resolution → PDG seed → backward/forward BFS over data and control dependence → optional alias/taint/interprocedural expansion → statement slice.",
    implementation:
      "rgctl-analysis slicing.rs, interprocedural_slicing.rs, cpg.rs, field_write.rs, ast_skeleton.rs.",
    cli: "rgctl slice <file> --line N --variable V [--with-alias] [--taint]; rgctl cpg flows|mutations|slice",
    limits:
      "Slices are sound only within the modeled semantics. Aliasing is opt-in and conservative in places; external calls and reflection may break the chain.",
    docs: [
      { href: "/docs/design/program-slicing-design/", label: "Slicing design" },
      { href: "/docs/design/hybrid-cpg-plan/", label: "Hybrid CPG design" },
    ],
  },
  {
    title: "Taint, vulnerability reachability, and threat modeling",
    question: "How does it decide whether a CVE is reachable and what the threat path is?",
    answer:
      "Taint analysis propagates untrusted input from sources to sinks, accounting for sanitizers and declared rules. Vulnerability analysis joins OSV advisories, dependency versions, affected symbols, and code paths, then emits OpenVEX and SARIF with an epistemic verdict. The same evidence feeds a deterministic threat-model pack: entry points, sinks, DFD edges, and STRIDE candidates with provenance.",
    algorithm:
      "Source/sink rules → taint propagation and sanitizer neutralization → OSV advisory and lockfile resolution → symbol/call-path reachability → four-state verdict → OpenVEX/SARIF. Threat-model generation reuses the same graph and lazy PDG evidence to classify entry points, sinks, and STRIDE candidates; it does not ask a model to invent the graph.",
    implementation:
      "rgctl-analysis taint.rs; rgctl-security osv.rs, vuln_analyze.rs, sarif.rs, threat_model.rs.",
    cli: "rgctl taint --sink, rgctl vuln fetch|scan|analyze|triage, rgctl vuln threat-model, rgctl deps check",
    limits:
      "Unresolved symbols become under_investigation, not a false not_exploitable. Shaded JARs, reflection, generated code, and incomplete lockfiles can hide reachability. Threat-model candidates are structural evidence; business context, runtime flags, and out-of-graph systems still need review.",
    docs: [
      { href: "/docs/design/taint-analysis-design/", label: "Taint and OSV design" },
      { href: "/docs/design/threat-model-generation/", label: "Threat-model design" },
      { href: "/docs/guides/vulnerability-and-osv-analysis/", label: "Single advisory guide" },
      { href: "/docs/guides/vulnerability-reachability/", label: "Batch scanning guide" },
    ],
  },
  {
    title: "Clone detection",
    question: "How does it distinguish duplication from structural similarity?",
    answer:
      "Three tiers: BLAKE3 body hashes for exact clones; a 256-bit token Bloom filter with LSH for renamed near-clones; and SESE hammock extraction with two rounds of 1-WL color refinement for sub-function structural clones.",
    algorithm:
      "Exact body hash → 4-band LSH Bloom Jaccard → SESE region extraction → 1-WL canonical structural hash → group by digest.",
    implementation:
      "rgctl-analysis clones.rs, fragment_clones.rs; CLI clones.rs.",
    cli: "rgctl clones --mode exact|bloom|fragment",
    limits:
      "Type-3/4 detection is structural, not semantic equivalence. Fragment size limits and CFG availability affect recall.",
    docs: [
      { href: "/docs/design/clone-detection-design/", label: "Clone design" },
      { href: "/docs/guides/clone-detection/", label: "Clone guide" },
    ],
  },
  {
    title: "Semantic search",
    question: "How does it find code by intent without a GPU?",
    answer:
      "An offline vocabulary projection produces compact vectors, optionally diffused over the call graph, quantized to one bit per dimension. Query scoring fuses Hamming similarity with PageRank, blast radius, and token Bloom signals.",
    algorithm:
      "Token projection (256-d) → optional Jacobi call-graph diffusion (α=0.25) → sign quantization → Hamming search → late fusion with graph signals.",
    implementation:
      "rgctl-analysis semantic_*.rs, semantic_fusion.rs; rgctl-graph structural_sketch.rs.",
    cli: "rgctl semantic index|query|distill",
    limits:
      "This is a compact, offline approximation, not an LLM embedding. The default vocab projection has a different recall profile from a large neural model.",
    docs: [
      { href: "/docs/design/semantic-search-design/", label: "Semantic design" },
      { href: "/docs/guides/semantic-search/", label: "Semantic guide" },
    ],
  },
  {
    title: "Migration planning",
    question: "How does it order a large extraction?",
    answer:
      "Functions are grouped into packages, package call edges become a macro graph, and a multi-objective score combines PageRank, harmonic closeness, blast radius, and community membership. A dependency-aware topological order or priority order produces the plan.",
    algorithm:
      "Package census → aggregate inter-package calls → normalized PR/harmonic/blast/community score → topological or priority scheduling → migration_graph.json and migration_plan.json.",
    implementation:
      "rgctl-analysis migration.rs, structured_query.rs; dashboard migration exports.",
    cli: "rgctl discover --with-harmonic --export-migration-hints, rgctl inventory --by import-prefix",
    limits:
      "The weights are heuristic and configurable. The plan is a decision aid, not a proof that a package is independently extractable.",
    docs: [
      { href: "/docs/design/migration-planner-design/", label: "Migration design" },
      { href: "/docs/guides/migration-planning/", label: "Migration guide" },
    ],
  },
  {
    title: "Temporal review and policy gates",
    question: "How does it review a PR structurally?",
    answer:
      "Stable node keys identify symbols across snapshots, snapshot diff finds added/removed/changed nodes and edges, and git hunks scope the delta. Policy evaluation classifies new versus existing violations and returns call-path evidence.",
    algorithm:
      "StableNodeKey identity → snapshot digest short-circuit → parallel node index → edge merge join → git hunk scope → policy evaluation and review spines.",
    implementation:
      "rgctl-graph snapshot_diff.rs, stable_key.rs; rgctl-incremental; rgctl-analysis policy.rs, review_paths.rs.",
    cli: "rgctl diff, rgctl review paths|check, rgctl check --policy-file",
    limits:
      "Review quality depends on a compatible base snapshot and accurate git refs. A vacuous policy is still a passing gate; validate domain mappings.",
    docs: [
      { href: "/docs/design/graph-diff-design/", label: "Snapshot diff design" },
      { href: "/docs/design/ci-policy-checks-design/", label: "CI policy design" },
    ],
  },
  {
    title: "Incremental update and watch",
    question: "How does it stay current without a full re-index?",
    answer:
      "File hashes identify changed inputs. Incremental update rewrites affected nodes and edges and cascades through reverse callers where needed; watch re-runs the updater on file events. Merge combines multiple repository snapshots while preserving stable identities.",
    algorithm:
      "File hash diff → affected file scope → incremental updater → reverse-call cascade → snapshot commit; watch event loop; multi-repo merge.",
    implementation:
      "rgctl-incremental, rgctl-extraction merge.rs, CLI update/watch/merge.",
    cli: "rgctl update, rgctl watch, rgctl merge, rgctl serve --watch",
    limits:
      "A stale or partial index produces confident wrong answers. Status and coverage checks are part of the workflow, not optional UI.",
    docs: [
      { href: "/docs/guides/watch-mode/", label: "Watch mode guide" },
      { href: "/docs/analysis-architecture/", label: "Analysis architecture" },
    ],
  },
  {
    title: "Lossless write-back",
    question: "How can an agent edit source without reformatting it?",
    answer:
      "Lossless CST and content sidecars preserve trivia, comments, line endings, and spans. A piece-table write-back splices only the verified range, with a byte-exact verification step before export or patch.",
    algorithm:
      "Lossless CST + content store → span-indexed piece table → patch validation → byte-exact verify → export/patch.",
    implementation:
      "rgctl-extraction lossless CST, rgctl-graph content store, writeback piece table.",
    cli: "rgctl discover --lossless, rgctl writeback verify|export|patch",
    limits:
      "Lossless mode is opt-in and language-dependent. It does not make semantic edits safe by itself; callers still need the graph and tests.",
    docs: [
      { href: "/docs/design/lossless-writeback-architecture/", label: "Lossless design" },
    ],
  },
];

const approximations = [
  ["PageRank", "Power iteration with damping 0.85; 20 iterations at ≤500k nodes, 8 above."],
  ["Betweenness", "Exact Brandes for V≤500; K=512 degree-stratified pivots above."],
  ["Harmonic", "Exact bitset for V≤8,192; HyperLogLog p=14/12/10 above."],
  ["Communities", "Fast-Leiden modularity partition; hub stripping and labels are heuristic."],
  ["Semantic search", "Offline vocab projection and sign quantization, not a neural LLM embedding."],
  ["Taint", "Rule- and path-based; unresolved symbols are under_investigation, not safe."],
  ["Migration", "Weighted heuristic schedule, not a proof of extractability."],
  ["Blast radius", "SCC-collapsed reachability; dynamic dispatch and external code may be incomplete."],
];

export default function AlgorithmsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
          Docs / Algorithms
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
          Algorithms and implementations
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[var(--body)]">
          This is the map of how rgctl turns source code into a graph and how it
          answers impact, architecture, security, and migration questions. Each
          section links to the engineering design document, the implementation
          area, the CLI surface, and the limits you should know before trusting
          a result.
        </p>
        <p className="mt-3 text-sm text-[var(--mute)]">
          For task-oriented walkthroughs, start with the{" "}
          <Link href="/docs/guides/" className="underline">
            guides
          </Link>
          . For byte layouts and invariants, use the{" "}
          <Link href="/docs/design/" className="underline">
            engineering design index
          </Link>
          .
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-[var(--hairline)] bg-[var(--canvas-soft)] p-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
          Ask your agent
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
          “Which callers and endpoints are in the blast radius if I change
          priceShoppingCart?”
        </p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--mute)]">
          The agent runs
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--hairline)] bg-[var(--code-bg)] p-3 font-[family-name:var(--font-mono)] text-[12px] text-[var(--tok-plain)]">
          rgctl -f json blast-radius &quot;priceShoppingCart&quot; --depth 3
        </pre>
      </div>

      <div className="mt-10 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--mute)]">
          From source to a queryable answer
        </p>
        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-5">
          {["Source + Tree-sitter", "Typed graph", "CSR / mmap", "Analysis passes", "JSON / agent"].map((step, index) => (
            <div key={step} className="rounded border border-[var(--hairline)] bg-[var(--canvas)] p-3">
              <span className="font-mono text-[10px] text-[var(--mute)]">0{index + 1}</span>
              <p className="mt-1 font-medium text-[var(--ink)]">{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 space-y-8">
        {layers.map((layer) => (
          <section key={layer.title} className="rounded-lg border border-[var(--hairline)] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
                  {layer.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[var(--primary)]">
                  {layer.question}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-4xl leading-relaxed text-[var(--body)]">
              {layer.answer}
            </p>
            <div className="mt-5 grid gap-4 border-t border-[var(--hairline)] pt-5 text-sm md:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">Algorithm</p>
                <p className="mt-1 text-[var(--body)]">{layer.algorithm}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">Implementation</p>
                <p className="mt-1 text-[var(--body)]">{layer.implementation}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">CLI</p>
                <p className="mt-1 font-mono text-[12px] text-[var(--body)]">{layer.cli}</p>
              </div>
            </div>
            <div className="mt-5 rounded border-l-2 border-[var(--primary)] bg-[var(--canvas-soft)] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">Limits</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--body)]">{layer.limits}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {layer.docs.map((doc) => (
                <Link
                  key={doc.href}
                  href={doc.href}
                  className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]"
                >
                  {doc.label} →
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
          What is exact, approximate, or heuristic?
        </h2>
        <p className="mt-2 max-w-3xl text-[var(--body)]">
          These distinctions matter when an agent turns a graph result into a
          code change. Do not present an approximation as a proof.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--hairline)] text-[var(--mute)]">
                <th className="py-2 pr-4 font-medium">Area</th>
                <th className="py-2 font-medium">Property</th>
              </tr>
            </thead>
            <tbody className="text-[var(--body)]">
              {approximations.map(([area, property]) => (
                <tr key={area} className="border-b border-[var(--hairline)]">
                  <td className="py-3 pr-4 font-medium text-[var(--ink)]">{area}</td>
                  <td className="py-3">{property}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-6">
        <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
          Engineering design documents
        </h2>
        <p className="mt-2 max-w-3xl text-[var(--body)]">
          The public design index contains the byte layouts, complexity
          arguments, invariants, CLI contracts, and known boundaries for every
          subsystem.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/docs/design/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]">
            Design index →
          </Link>
          <Link href="/docs/analysis-architecture/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]">
            Analysis architecture →
          </Link>
          <Link href="/docs/graph-storage-architecture/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]">
            Graph storage →
          </Link>
          <Link href="/docs/design/lossless-writeback-architecture/" className="rounded border border-[var(--hairline)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--canvas-soft)]">
            Lossless write-back →
          </Link>
        </div>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-[var(--mute)]">
        Implementation details and thresholds are verified against the design
        documents and source tree. This page intentionally separates exact,
        approximate, and heuristic behavior; a graph result is evidence, not a
        substitute for tests.
      </p>
    </div>
  );
}
