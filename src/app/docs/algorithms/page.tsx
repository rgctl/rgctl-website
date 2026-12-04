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
      "A single Tree-sitter parse per file feeds a Rayon worker pool through a KindDispatchTable and ScopeStack. The workers emit typed nodes and edges, content hashes, and an optional procedural payload into a columnar snapshot. The graph is built once and queried later.",
    algorithm:
      "Tree-sitter AST walk → language policy + KindDispatchTable/ScopeStack → normalized symbols and relationships → file and content digests → segmented external sort → columnar snapshot.",
    implementation:
      "rgctl-extraction, rgctl-graph, language crates, tree-sitter grammars; language policies and extraction semantics.",
    cli: "rgctl discover ., rgctl update, rgctl merge",
    limits:
      "Language coverage and extraction depth vary by plugin. Generated code, unresolved dynamic calls, and unsupported frameworks need explicit checks.",
    docs: [
      { href: "/docs/analysis-architecture/", label: "Analysis architecture" },
      { href: "/docs/graph-storage-architecture/", label: "Graph storage" },
    ],
  },

  {
    title: "Callable identity and symbol resolution",
    question: "How does it avoid merging overloaded or inherited symbols?",
    answer:
      "A qualified name is not enough to identify a callable. rgctl derives a language-specific callable discriminator from parameter types, receiver qualifiers, generic arity, and declaration syntax, then uses stable node identities so overloads remain distinct across snapshots. Ambiguous calls stay ambiguous rather than silently choosing an overload.",
    algorithm:
      "AST declaration facts → language identity policy → canonical callable discriminator → stable UUID and node extension → declaration/argument evidence → call resolution; unresolved stays unresolved.",
    implementation:
      "rgctl-plugin-helpers callable_identity, language policies, rgctl-graph stable_key.rs and node extension, rgctl-analysis callgraph.rs.",
    cli: "rgctl find --type function, rgctl -f json relations -e overrides, rgctl status",
    limits:
      "Identity rules are language-specific. Dynamic languages follow runtime name binding; TypeScript declarations and runtime implementations can have separate identities. Ambiguous evidence is intentionally not collapsed into a guess.",
    docs: [
      { href: "/docs/design/tier1-callable-identity/", label: "Callable identity design" },
      { href: "/docs/languages/", label: "Language coverage" },
    ],
  },
  {
    title: "Framework route and DI extraction",
    question: "How does it know an HTTP route or an injected dependency?",
    answer:
      "Language and framework plugins recognize route declarations and dependency-injection patterns, then emit typed ExposesRoute and Injects edges. Those edges become entry points for blast radius, dead-code roots, review context, and threat-model surfaces.",
    algorithm:
      "Framework annotation/decorator/route patterns → controller and handler facts → ExposesRoute / Injects edges → entry-point and trust-boundary classification.",
    implementation:
      "Language plugins and framework rules; entry-point classification in the taint and threat-model passes.",
    cli: "rgctl -f json relations -e exposesroute, rgctl -f json relations -e injects, rgctl vuln threat-model",
    limits:
      "Framework coverage varies by language and plugin. Dynamic route registration, reflection-based DI, and gateway-level configuration may not appear in the graph.",
    docs: [
      { href: "/docs/design/framework-extraction-design/", label: "Framework extraction design" },
      { href: "/docs/guides/dependency-injection-and-frameworks/", label: "Framework and DI guide" },
      { href: "/docs/design/threat-model-generation/", label: "Threat-model design" },
    ],
  },
  {
    title: "MRO and override resolution",
    question: "How does it select the implementation behind an override?",
    answer:
      "rgctl computes method resolution order with language-specific strategies: C3 linearization for Python, leftmost-base depth-first for C++, class-over-interface for Java/C#/Kotlin/TypeScript/JavaScript/PHP, class plus reverse-included modules for Ruby, and inherent-over-trait for Rust. It emits Overrides edges and retargets typed calls; superseded definitions are excluded.",
    algorithm:
      "Inheritance graph → language MRO strategy → linearized method chains → Overrides edges → typed call retargeting → superseded-definition filtering.",
    implementation:
      "rgctl-analysis mro.rs; rgctl-graph override_resolution.rs; rgctl-plugin-api dispatch policy and heritage kinds.",
    cli: "rgctl -f json relations -e overrides",
    limits:
      "MRO is static and language-specific. It does not prove runtime dispatch. Reflection, dynamic proxies, external implementations, and ambiguous simple names can leave dispatch unresolved.",
    docs: [
      { href: "/docs/design/tier1-callable-identity/", label: "Callable identity and MRO" },
    ],
  },
  {
    title: "SCIP overlay",
    question: "How do compiler-exact call edges get into the graph?",
    answer:
      "An optional SCIP protobuf index supplies compiler-grade definitions and references. rgctl maps those occurrences onto graph nodes and upgrades ambiguous or missing Calls edges with resolved_via=scip. The overlay is opt-in and local.",
    algorithm:
      "Load .scip protobuf → map definition occurrences to graph nodes → map reference occurrences to call sites → insert/upgrade Calls edges → record resolved_via=scip and overlay stats.",
    implementation:
      "rgctl-analysis scip_overlay.rs; CLI discover --scip PATH.scip.",
    cli: "rgctl discover . --scip path/to/index.scip",
    limits:
      "The overlay covers Calls, not every semantic relation. Quality depends on the external indexer's coverage. It is an input, not a replacement for graph analysis or tests.",
    docs: [
      { href: "/docs/design/scip-overlay-design/", label: "SCIP overlay design" },
      { href: "/docs/user-guide/", label: "Discovery flags" },
      { href: "/docs/json-api/", label: "JSON and CLI contract" },
    ],
  },
  {
    title: "Call bindings and type inference",
    question: "How does it connect arguments across a call?",
    answer:
      "Interprocedural CFG call bindings map a selected invocation to its target, producing typed actual/formal, receiver, and return/result transfers from persisted operand records. Receiver and type inference supply the target and receiver conventions that make those bindings possible.",
    algorithm:
      "Invocation/target selection → operand records → actual/formal and receiver/return transfers → query-local binding arena → slice/taint/origin consumers.",
    implementation:
      "rgctl-analysis call_bindings.rs, interprocedural_cfg.rs, type_inference.rs, receiver_closure.rs, operands.rs.",
    cli: "rgctl cpg calls|pdg|slice, rgctl slice --with-alias",
    limits:
      "Binding does not establish execution or prove whole-program behavior. Dynamic targets and unresolved receivers remain explicit uncertainty. Call bindings are query-local and revision-bound.",
    docs: [
      { href: "/docs/design/call-bindings/", label: "Call bindings design" },
      { href: "/docs/design/function-operands/", label: "Function operands" },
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
    title: "SCC condensation",
    question: "How does it make recursive call graphs queryable?",
    answer:
      "A discover-time Kosaraju pass finds strongly connected components in the call graph and condenses each cycle into one DAG vertex. Reachability then operates on the condensed DAG, so mutually recursive calls cannot loop forever and impact is reported by SCC rather than by a unique path.",
    algorithm:
      "Kosaraju two-pass SCC discovery (finish order + reverse graph) → component assignment → condensed call DAG → component-level reachability.",
    implementation:
      "rgctl-analysis blast_radius_scc.rs; persisted SCC/blast engine snapshots.",
    cli: "rgctl blast-radius <symbol> [--depth N] [--summary]",
    limits:
      "Cycles are collapsed for reachability, so the answer is a set of affected components and callers, not a unique execution path. Dynamic dispatch and external code may be absent.",
    docs: [
      { href: "/docs/design/blast-radius-design/", label: "SCC and blast-radius design" },
    ],
  },

  {
    title: "Dependency cycle analysis",
    question: "How does it find circular dependencies?",
    answer:
      "A second Kosaraju SCC pass runs over the typed dependency topology. Components with more than one declaration and at least one internal Calls edge are reported as circular dependencies; a bounded reverse BFS supplies the impact radius. Discovery reports the cycle count, while blast radius uses its larger SCC engine for reachability.",
    algorithm:
      "Dependency topology → Kosaraju SCC → cyclic component filter → internal Calls check → reverse BFS impact radius → discovery report.",
    implementation:
      "rgctl-analysis dependency.rs; StructuralTopology / PetGraphView Kosaraju; discovery analytics.",
    cli: "rgctl discover . (reports cycle count), rgctl status",
    limits:
      "Cycle membership is structural, not runtime proof. Graphs at or above 500k nodes skip the explicit cycle list because blast-radius SCC covers cycles. The impact radius is bounded by traversal configuration, and dynamic imports can hide edges.",
    docs: [
      { href: "/docs/design/dependency-cycles-design/", label: "Dependency cycles design" },
      { href: "/docs/analysis-architecture/", label: "Analysis architecture" },
    ],
  },

  {
    title: "Blast radius and reachability",
    question: "How does it find every caller, even through recursive cycles?",
    answer:
      "Blast radius runs over the SCC-condensed call DAG. A query uses component reachability, a depth-bounded BFS, or a precomputed bitset path, depending on depth and policy options, then filters callers and scores impact.",
    algorithm:
      "SCC-condensed call DAG → bitset/BFS reachability → depth filter → caller/endpoint extraction → impact metrics.",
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
    title: "Complexity and code health",
    question: "How does it flag functions that are hard to change?",
    answer:
      "rgctl reads cyclomatic and cognitive complexity plus lines of code for each function. It classifies cyclomatic complexity as low (≤5), medium (6–10), high (11–20), or critical (>20), and aggregates averages and counts at repository scale. This is a code-health signal, separate from centrality.",
    algorithm:
      "Extraction-time cyclomatic/cognitive counters + LOC → per-function classification → repository averages and level counts.",
    implementation:
      "rgctl-analysis complexity.rs; discover analytics and inventory output.",
    cli: "rgctl discover . (reports average/high/medium); rgctl metrics --pagerank (load-bearing rank)",
    limits:
      "Thresholds are heuristics, not defect prediction. Generated code, large switch tables, and test code need context. Complexity does not replace review or tests.",
    docs: [
      { href: "/docs/design/complexity-metrics-design/", label: "Complexity design" },
      { href: "/docs/user-guide/", label: "Discovery metrics" },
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
      "AST lowering → CFG basic blocks and edges → CHK immediate dominators/frontiers → reverse-CFG post-dominance → lexical-scope reaching definitions → PDG; optional loop-carried classification with --with-dfg-loops.",
    implementation:
      "rgctl-analysis cfg.rs, dominance.rs, pdg.rs, dataflow.rs, cfg_pdg_archive.rs.",
    cli: "rgctl inspect <symbol> cfg|dom|pdg, rgctl discover --with-cfg, rgctl cpg",
    limits:
      "Data dependence uses lexical (name, scope_id) definitions. Aliasing, reflection, native code, exceptions, and dynamic dispatch can require manual review. Loop-carried reachability is opt-in because the per-def-use back-edge check adds cost.",
    docs: [
      { href: "/docs/design/cfg-design/", label: "CFG design" },
      { href: "/docs/design/dominance-design/", label: "Dominance design" },
      { href: "/docs/design/pdg-design/", label: "PDG design" },
    ],
  },
  {
    title: "Value origins and environment flow",
    question: "How does it connect values across locals, fields, receivers, and closures?",
    answer:
      "A query-local monotone worklist composes local value transfers, selected-invocation bindings, and environment bindings. It propagates possible origins to receiver values and activates member candidates only when a matching type reaches the exact receiver. This is bounded analysis with explicit uncertainty, not whole-program points-to analysis.",
    algorithm:
      "Local value transfers + formal entries + environment bindings → possible-origin seeds → monotone worklist → receiver/member candidate activation → query result with diagnostics.",
    implementation:
      "rgctl-analysis value_origins.rs, local_value_flow.rs, environment.rs, receiver_closure.rs, formal_entry definitions.",
    cli: "rgctl cpg flows|pdg|slice, rgctl slice --with-alias",
    limits:
      "The analysis is query-local and bounded. It does not establish a complete heap, alias, or lifecycle model. Empty candidate sets do not prove that no runtime target exists.",
    docs: [
      { href: "/docs/design/value-origins/", label: "Value origins design" },
      { href: "/docs/design/local-value-flow/", label: "Local value flow" },
      { href: "/docs/design/environment-flow/", label: "Environment flow" },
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
    title: "Dead-code reachability",
    question: "How does it distinguish dead code from an unused public API?",
    answer:
      "rgctl seeds reachability from modeled entry points, then traverses calls, references, inheritance, route, DI, and containment edges. Unreached symbols become findings classified as unused imports, functions, classes, variables, modules, or type aliases, with high/medium/low confidence instead of one binary verdict.",
    algorithm:
      "Modeled root set → BFS over reference and containment edges → unreached symbol classification → visibility and confidence tiering → findings with evidence.",
    implementation:
      "rgctl-analysis dead_code.rs; CLI dead_code.rs and dead_code_output.rs.",
    cli: "rgctl -f json dead-code --confidence high|medium|low",
    limits:
      "Framework callbacks, reflection, dynamic imports, and external consumers can make a live symbol look dead. Public APIs are intentionally low confidence; the result is deletion evidence, not permission to delete.",
    docs: [
      { href: "/docs/design/dead-code-design/", label: "Dead-code design" },
      { href: "/docs/guides/dead-code-detection/", label: "Dead-code guide" },
      { href: "/questions/can-rgctl-find-dead-code/", label: "Dead-code question" },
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
      "There are three embedder families: compiled vocab accumulation (default; a static 256-d token matrix), deterministic sign-hash (FNV-1a token hashing; no model), and the neural ONNX family (generic ONNX or the bundled code-daemon model; opt-in). Retrieval has three stages: 1-bit sign quantization + POPCNT Hamming candidates, optional Jacobi call-graph diffusion, and multi-signal late fusion with token overlap, Bloom Jaccard, PageRank, and blast radius.",
    algorithm:
      "Vocab | sign-hash | ONNX/code-daemon → dense vector → optional Jacobi diffusion (α=0.25, 2 iterations) → sign quantization (32 bytes/256-d) → Hamming candidate pool → late fusion with graph signals. Code-daemon is a neural ONNX variant, not a fourth family.",
    implementation:
      "rgctl-analysis semantic_vocab.rs, semantic_onnx.rs, semantic_code_daemon.rs, semantic_fusion.rs; rgctl-graph structural_sketch.rs.",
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
      "Stable node keys identify symbols across snapshots, snapshot diff finds added/removed/changed nodes and edges, and git hunks scope the delta. Policy evaluation uses a violation ledger to classify new, existing, resolved, and regression findings, then returns call-path evidence.",
    algorithm:
      "StableNodeKey identity → snapshot digest short-circuit → parallel node index → edge merge join → git hunk scope → policy evaluation and review spines.",
    implementation:
      "rgctl-graph snapshot_diff.rs, stable_key.rs; rgctl-incremental; rgctl-analysis policy.rs, policy_diff.rs, violation_ledger.rs, review_paths.rs.",
    cli: "rgctl diff, rgctl review paths|check, rgctl check --policy-file",
    limits:
      "Review quality depends on a compatible base snapshot and accurate git refs. A vacuous policy is still a passing gate; validate domain mappings.",
    docs: [
      { href: "/docs/design/graph-diff-design/", label: "Snapshot diff design" },
      { href: "/docs/design/ci-policy-checks-design/", label: "CI policy design" },
    ],
  },
  {
    title: "Git co-change and temporal coupling",
    question: "How does it find files that change together?",
    answer:
      "With git history enabled, rgctl derives co-change relations from commits: files that repeatedly change in the same commit are connected with a weighted cochangeswith edge. The signal complements structural coupling; it does not prove a runtime dependency.",
    algorithm:
      "Git history → commit/file incidence → co-change pair counts → weighted cochangeswith relations → churn/hotspot combination.",
    implementation:
      "rgctl-analysis git_churn.rs; discovery --with-git; relations edge export.",
    cli: "rgctl discover . --with-git, rgctl -f json relations -e cochangeswith, rgctl metrics --churn",
    limits:
      "History quality and commit granularity dominate the result. Squashed, generated, or bulk commits can create false coupling. Co-change is temporal evidence, not a call edge.",
    docs: [
      { href: "/docs/design/co-change-design/", label: "Co-change design" },
      { href: "/docs/guides/graph-metrics/", label: "Graph metrics guide" },
      { href: "/docs/user-guide/", label: "Git discovery flags" },
    ],
  },
  {
    title: "Multi-repo merge and parked relations",
    question: "How does it merge graphs without losing unresolved edges?",
    answer:
      "rgctl parks unresolved external relations, then resolves them when another repository snapshot is merged. Stable identities, aliases, and deterministic merge order preserve nodes and edges; unresolved relations remain explicit instead of disappearing.",
    algorithm:
      "Park unresolved relations → load merge inputs → resolve identities/aliases → deterministic edge merge and deduplication → commit combined snapshot.",
    implementation:
      "rgctl-extraction merge.rs, rgctl-graph parked references; CLI merge.",
    cli: "rgctl merge",
    limits:
      "A merge is not a whole-program link step. Conflicting identities, missing repositories, and external dependencies can remain unresolved. Inspect merge diagnostics before treating the combined graph as complete.",
    docs: [
      { href: "/docs/design/multi-repo-merge-design/", label: "Merge design" },
      { href: "/docs/analysis-architecture/", label: "Analysis architecture" },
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
      { href: "/docs/design/incremental-watch-design/", label: "Incremental and watch design" },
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
  ["Semantic embedding", "Three families: compiled vocab (default), deterministic sign-hash, and neural ONNX/code-daemon (opt-in)."],
  ["Semantic retrieval", "1-bit SimHash/Hamming candidates → optional Jacobi diffusion → late fusion with token, Bloom, PageRank, and blast signals."],
  ["MRO", "Language-specific linearization, not one universal C3 rule."],
  ["SCIP overlay", "Compiler-exact Calls only; coverage depends on the external index."],
  ["Dead code", "Reachability plus confidence tiers; not proof that deletion is safe."],
  ["Complexity", "Cyclomatic/cognitive thresholds are heuristics, not defect prediction."],
  ["Co-change", "Temporal history signal; not a runtime dependency."],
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
          This is the full map of how rgctl turns source code into a graph and
          how it answers impact, architecture, security, complexity, and
          migration questions. Each section links to the engineering design
          document, the implementation area, the CLI surface, and the limits you
          should know before trusting a result.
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
        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-6">
          {["Source + Tree-sitter", "Symbol resolution", "Typed graph", "CSR / mmap", "Analysis passes", "JSON / agent"].map((step, index) => (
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


      <section className="mt-14 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-6">
        <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
          What is available when?
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--hairline)] text-[var(--mute)]">
                <th className="py-2 pr-4 font-medium">Availability</th>
                <th className="py-2 font-medium">Surfaces</th>
              </tr>
            </thead>
            <tbody className="text-[var(--body)]">
              <tr className="border-b border-[var(--hairline)]"><td className="py-3 pr-4 font-medium text-[var(--ink)]">Default discover analytics</td><td className="py-3">extraction, snapshot, topology, communities, complexity, PageRank/betweenness, dependency cycles, blast engine</td></tr>
              <tr className="border-b border-[var(--hairline)]"><td className="py-3 pr-4 font-medium text-[var(--ink)]">Opt-in discovery</td><td className="py-3"><code className="font-mono text-xs">--with-cfg</code>, <code className="font-mono text-xs">--with-taint</code>, <code className="font-mono text-xs">--with-git</code>, <code className="font-mono text-xs">--scip</code>, <code className="font-mono text-xs">--with-universe</code>, semantic index, <code className="font-mono text-xs">--lossless</code></td></tr>
              <tr className="border-b border-[var(--hairline)]"><td className="py-3 pr-4 font-medium text-[var(--ink)]">Query-time</td><td className="py-3">callers, blast-radius, slices, CPG, clones, dead-code, review, threat-model</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-[var(--ink)]">Coverage-dependent</td><td className="py-3">framework routes/DI, MRO, SCIP edge coverage, taint paths, semantic recall, co-change history</td></tr>
            </tbody>
          </table>
        </div>
      </section>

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
