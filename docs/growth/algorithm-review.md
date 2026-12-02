# rgctl algorithms and features review

**Date:** 2026-12-02  
**Scope:** Public website guide content plus the product repo design docs under `docs/design/`, `docs/analysis-architecture.md`, `docs/graph-storage-architecture.md`, and the Rust implementation crates.  
**Purpose:** audit what rgctl claims, identify gaps between design and public docs, and define the new public algorithms page.

## Outcome

There is now a public page at [`/docs/algorithms/`](../../src/app/docs/algorithms/page.tsx) linked from the docs sidebar, primary navigation, sitemap, and `llms.txt`.

The page maps every major subsystem to:

- the question it answers
- the algorithm in plain terms
- the implementation area
- the CLI surface
- known limits
- the engineering design document

## Feature and algorithm inventory

| Subsystem | Algorithm / model | Implementation | Design source | Public status |
|---|---|---|---|---|
| Extraction | Tree-sitter AST walk, parallel workers, digesting | `rgctl-extraction`, language crates | `docs/analysis-architecture.md` | Shipped |
| Snapshot storage | Columnar rows + mmap + CSR | `rgctl-graph` | `graph-storage-architecture.md`, `csr-topology-architecture.md` | Shipped |
| Graph topology | Dense vertex index, typed CSR sub-slices | `StructuralTopology`, `CodeGraphCsr`, `FlatGraphIndex` | `csr-topology-architecture.md` | Shipped |
| Blast radius | Kosaraju SCC condensation + bitset/BFS reachability | `blast_radius_scc.rs`, `blast_engine_snapshot.rs` | `blast-radius-design.md` | Shipped |
| PageRank | Pull-based CSR power iteration | `centrality.rs` | `graph-metrics-design.md` | Shipped |
| Betweenness | Exact Brandes / sampled pivots | `centrality.rs`, `centrality_approx.rs` | `graph-metrics-design.md` | Shipped |
| Harmonic | Exact bitset / HyperLogLog HyperBall | `centrality_approx.rs` | `graph-metrics-design.md` | Shipped |
| Communities | Fast-Leiden + hub stripping + heuristic labels | `community.rs`, `community_label.rs` | `community-query-and-naming-plan.md` | Shipped, labels heuristic |
| CFG | AST lowering into basic blocks | `cfg.rs`, `cfg_builder.rs` | `cfg-design.md` | Shipped |
| Dominance | CHK immediate dominators, post-dominators, frontiers | `dominance.rs` | `dominance-design.md` | Shipped |
| PDG | Post-dominance control edges + reaching definitions | `pdg.rs`, `dataflow.rs` | `pdg-design.md` | Shipped |
| Slicing | Backward/forward PDG traversal, optional taint/alias | `slicing.rs`, `interprocedural_slicing.rs` | `program-slicing-design.md` | Shipped |
| Hybrid CPG | Repo graph + procedural sidecars | `cpg.rs`, `field_write.rs`, `ast_skeleton.rs` | `hybrid-cpg-plan.md` | Shipped, some plan language |
| Taint | Source/sink propagation, sanitizers, rules | `taint.rs`, `rgctl-security` | `taint-analysis-design.md` | Shipped |
| OSV/vuln | Advisory + version + symbol/path reachability + OpenVEX/SARIF | `rgctl-security` | `taint-analysis-design.md` | Shipped |
| Clone detection | BLAKE3 exact, token Bloom LSH, SESE + 1-WL fragments | `clones.rs`, `fragment_clones.rs` | `clone-detection-design.md` | Shipped |
| Semantic search | Vocab projection, Jacobi diffusion, sign quantization, late fusion | `semantic_*.rs`, `structural_sketch.rs` | `semantic-search-design.md` | Shipped |
| Migration | Package macro graph + weighted scheduler | `migration.rs`, `structured_query.rs` | `migration-planner-design.md` | Shipped, heuristic |
| Snapshot diff | Stable keys, digest short-circuit, parallel index, edge merge | `snapshot_diff.rs`, `stable_key.rs` | `graph-diff-design.md` | Shipped |
| Review/policy | Temporal snapshots, delta scope, policy ledger | `policy.rs`, `review_paths.rs` | `ci-policy-checks-design.md` | Shipped |
| Incremental/watch | File hash diff, updater, reverse-call cascade | `rgctl-incremental` | Guides + architecture | Shipped |
| Lossless write-back | CST + content store + piece table | `rgctl-extraction`, `rgctl-graph` | `lossless-writeback-architecture.md` | Shipped for Tier-1 |
| Threat modeling | STRIDE synthesis | `rgctl-security/threat_model.rs` | `threat-model-generation.md` | Shipped |
| Dashboard | Universe v2 + metagraph exports | `rgctl-dashboard` | `dashboard-v2.md` | Shipped |

## Findings

### 1. The public site lacked a coherent “how it works” entry point

The design docs exist and are high quality, but they were reachable only through a long sidebar under “Engineering Design.” A reader had to know which subsystem to open first.

**Fix:** add `/docs/algorithms/` as the map, with each layer linking to its design doc, CLI, and limits.

### 2. Version labels are inconsistent across design docs

I found multiple labels that need reconciliation:

- `RGCL v2` in `lossless-writeback-architecture.md`
- `RGCL v5` in `docs/design/README.md`
- `v5` in `analysis-architecture.md`
- `EdgeRow` described as `16B` in the lossless doc and `40B` in the storage/design index
- `cfg_pdg.archive.bin` described as `v3` in some docs and `v4` in `analysis-architecture.md`

This is the most important documentation correctness issue. The public algorithms page deliberately says the engineering documents are the source of truth and flags the version-label mismatch rather than inventing a number.

**Recommendation:** run a version audit across `docs/design/`, `analysis-architecture.md`, `graph-storage-architecture.md`, and `crates/rgctl-graph` before the next public release. Pick one current version per artifact and add a short compatibility table.

### 3. Shipped vs plan language is mixed

`hybrid-cpg-plan.md` and `community-query-and-naming-plan.md` still use “plan” in their filenames, while the features are shipped. Public readers cannot tell whether they are reading a proposal or current behavior.

**Recommendation:** rename plan docs once shipped, or add a status banner:

```text
Status: shipped · last verified against rgctl vX.Y.Z
```

### 4. Approximations are not obvious enough

The implementation intentionally uses approximations:

- PageRank iteration reduction above 500k nodes
- sampled betweenness above 500 nodes
- HyperLogLog above 8,192 nodes
- heuristic community labels
- 1-bit semantic quantization
- lexical-scope reaching definitions
- heuristic migration weights
- SCC-collapsed blast radius

These are reasonable engineering choices. They must be visible wherever an agent could treat a result as proof.

**Recommendation:** keep the “What is exact, approximate, or heuristic?” table on the algorithms page and link to it from the guides.

### 5. Several public claims need qualification

- “Lossless” applies to the supported Tier-1 languages, not every language.
- “Every caller” means every modeled call/reference edge; dynamic dispatch, reflection, and external code may be absent.
- “69 languages” spans Tier-1 deep analysis and Tier-2 tag coverage; depth is not equal.
- “Communities” are a modularity partition with heuristic labels, not ground-truth bounded contexts.
- “Semantic search” is an offline compact projection, not an LLM embedding model.
- “Benchmark” should not be used for single-machine timings.

**Recommendation:** add a one-line qualification next to each claim, not just in the design docs.

### 6. Missing public design coverage

The design index is strong on core analysis, but the public site has little or no algorithm-level explanation for:

- incremental update and watch correctness
- SCIP overlay and LSP-assisted resolution
- dependency-injection/framework extraction
- markdown context graph
- graph export formats
- dashboard/metagraph construction
- threat-model generation
- language tier differences

Some have guides; the algorithms page links what exists. The rest should be added as design docs or linked from the page.

### 7. Tests are not visible enough

Design docs reference unit/integration tests and invariants, but the public page does not show how correctness is validated. For a new project, this is more valuable than a logo wall.

**Recommendation:** add a “How we validate this” section or link to the relevant test files/invariants for each subsystem. At minimum:

- graph invariants
- stable-key round trips
- SCC reachability cases
- CFG/PDG fixtures
- taint verdict matrix
- clone fixtures
- snapshot diff cases
- policy regression cases

### 8. The page should stay question-led

The new page uses questions as section titles and answers in the first paragraph. This follows the same AEO/LLM strategy as the rest of the site.

### 9. No benchmark claims

The page says “local-machine timings” nowhere; the algorithm page avoids performance claims. The review plan now uses “observed locally,” not “benchmarked.”

## What the new page does

- Provides a one-screen map of the pipeline.
- Answers one question per subsystem.
- Gives algorithm, implementation, CLI, limits, and design links.
- Separates exact, approximate, and heuristic behavior.
- Links to the design index and architecture docs.
- Avoids unverified performance claims.

## Recommended next steps

### P0

1. Reconcile `RGCL`/`EdgeRow`/CFG archive versions across design docs.
2. Add a status banner (`shipped`, `experimental`, `plan`) to design docs.
3. Add the algorithms page to `llms.txt` and the sitemap (done).
4. Add “limits” links from the most important guides to `/docs/algorithms/`.

### P1

5. Add one diagram per major layer (pipeline, SCC condensation, CFG/PDG, taint verdict, snapshot diff).
6. Add a “How we validate this” section with test/invariant links.
7. Add a compatibility table for snapshot/archive versions.
8. Add public docs for incremental/watch, SCIP overlay, and framework extraction.

### P2

9. Add citations to the theoretical foundations already listed in the design docs.
10. Add an interactive graph that lets a reader click a node and see the analysis layers.
11. Add language-tier depth details to the languages page.
