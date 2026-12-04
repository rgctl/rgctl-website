# Algorithms page gap scan

**Date:** 2026-12-04  
**Question:** Does `/docs/algorithms/` list all algorithms and analysis machinery rgctl actually uses?  
**Scope:** Public [algorithms page](../../src/app/docs/algorithms/page.tsx), product `docs/design/`, architecture docs, README, CLI surface, and the Rust implementation modules.

> **Implementation status (2026-12-04):** the missing P0/P1 items and the requested P2 detail have been added to the public algorithms page: callable identity, framework/DI extraction, MRO, SCIP, call bindings/type inference, a standalone SCC section, blast-radius split, complexity, value origins, dead code, co-change, multi-repo merge, optional semantic embedders, loop-carried dependence, and the policy ledger. The seven missing design docs now exist and are linked: `scip-overlay-design`, `framework-extraction-design`, `dead-code-design`, `complexity-metrics-design`, `co-change-design`, `multi-repo-merge-design`, and `incremental-watch-design`. This report remains the audit trail; the coverage matrix below describes the pre-change page.

## Bottom line

The page is a good **subsystem map**, but it is not a complete **algorithm inventory**.

It has 14 layers and covers the main pipeline from extraction through write-back. Several shipped algorithms are missing or only mentioned in passing:

- **SCC** is mentioned inside the blast-radius answer, but has no standalone SCC section.
- **MRO / C3 method resolution and override resolution** is missing entirely.
- **SCIP overlay** is missing entirely.
- **Dead-code reachability** is missing entirely, despite having a guide and a question page.
- **Call-graph resolution** is underdescribed: callable identity, type inference, call bindings, and SCIP are not presented as a pipeline.
- **Complexity metrics** are not listed.
- **Framework/DI/route extraction** is not listed.
- **Git co-change** is not listed; only churn is.
- **Multi-repo merge / park-and-resolve** is reduced to a sentence.
- **Optional semantic embedders** (ONNX/code-daemon) are not described; the page implies vocab projection is the only mode.

## Coverage matrix

| Algorithm / mechanism | Implementation | Page status | Assessment |
|---|---|---|---|
| Tree-sitter extraction, parallel workers | `rgctl-extraction`, language crates | Present | Covered |
| Columnar snapshot + mmap + CSR | `rgctl-graph` | Present | Covered |
| Segmented external sort | `segmented_spill.rs` | Mentioned | One phrase, no detail |
| KindDispatchTable + ScopeStack AST engine | extraction pipeline | Missing | Major parser architecture not explained |
| **Kosaraju SCC condensation** | `blast_radius_scc.rs` | **Mentioned only** | Needs a first-class SCC section |
| SCC bitset/BFS reachability | `blast_engine_snapshot.rs` | Present | Covered inside blast radius |
| FastPageRank | `centrality.rs` | Present | Covered |
| Exact/sampled betweenness | `centrality.rs`, `centrality_approx.rs` | Present | Covered |
| HyperBall harmonic / HLL | `centrality_approx.rs` | Present | Covered |
| Fast-Leiden + hub stripping + naming | `community.rs`, `community_label.rs` | Present | Covered |
| CFG / CHK dominators / post-dominance | `cfg.rs`, `dominance.rs` | Present | Covered |
| Leaping reaching definitions / PDG | `pdg.rs`, `dataflow.rs` | Present | Covered |
| Loop-carried data dependence | `pdg.rs` (`--with-dfg-loops`) | Missing | Optional mode not documented |
| Program slicing | `slicing.rs` | Present | Covered |
| Hybrid CPG and field writes | `cpg.rs`, `field_write.rs` | Present | Covered |
| Taint / sanitizers / rules | `taint.rs` | Present | Covered |
| OSV / OpenVEX / SARIF | `rgctl-security` | Present | Covered |
| Threat model / STRIDE | `threat_model.rs` | Present | Covered |
| Exact / Bloom / SESE + 1-WL clones | `clones.rs`, `fragment_clones.rs` | Present | Covered |
| Semantic vocab projection + late fusion | `semantic_*.rs` | Present | Covered, but only the default path |
| Optional ONNX / code-daemon embedders | `semantic_onnx.rs`, `semantic_code_daemon.rs` | Missing | Page understates semantic modes |
| Migration planner | `migration.rs` | Present | Covered |
| Snapshot diff / stable keys | `snapshot_diff.rs`, `stable_key.rs` | Present | Covered |
| Review policy / ledger | `policy.rs`, `review_paths.rs` | Present | Basic coverage |
| Incremental update / watch | `rgctl-incremental` | Present | Covered |
| Multi-repo merge / park-and-resolve | merge pipeline | Underdescribed | One sentence |
| Lossless write-back | CST/content store/piece table | Present | Covered |
| **C3 + language-specific MRO** | `mro.rs` | **Missing** | Major omission |
| **SCIP overlay** | `scip_overlay.rs` | **Missing** | Major omission |
| **Dead-code reachability** | `dead_code.rs` | **Missing** | Major omission |
| **Call bindings / interprocedural CFG** | `call_bindings.rs`, `interprocedural_cfg.rs` | Missing | Needed to explain slicing depth |
| **Callable identity / overload identity** | `tier1-callable-identity.md` | Missing | Needed for MRO and accurate call edges |
| **Type inference / receiver closure** | `type_inference.rs`, `receiver_closure.rs` | Missing | Internal, but relevant to call resolution |
| **Framework route / DI extraction** | `ExposesRoute`, `Injects` | Missing | Important public feature |
| **Complexity metrics** | `complexity.rs` | Missing | `discover` reports it, but page does not explain it |
| **Git co-change relations** | `git_churn.rs`, `cochangeswith` | Missing | Only churn is mentioned |
| Value origins / local value flow | `value_origins.rs`, `local_value_flow.rs` | Missing | Internal analysis depth |
| Environment flow / field origins | `environment_flow.md` | Missing | Internal analysis depth |

## Detailed findings

### 1. SCC is present, but not as an algorithm section

The blast-radius section says:

> Kosaraju SCC condensation → condensed call DAG → bitset/BFS reachability → depth filter → impact metrics.

That is accurate, but a reader cannot find “SCC” as its own concept, see why cycles are collapsed, or understand the difference between SCC reachability and depth-bounded BFS.

**Recommendation:** split this into two sections or add explicit subsections:

- **SCC condensation (Kosaraju)** — cycle collapse, DAG construction, impact by SCC.
- **Reachability** — bitset vs BFS, depth limits, `--with-slices`.

Add the SCC design link and a small diagram.

### 2. MRO / method resolution is completely missing

`mro.rs` implements language-specific method resolution:

- C3 linearization for Python
- leftmost-base depth-first for C++
- class-over-interface for Java, C#, Kotlin, TypeScript/JavaScript, PHP
- class + reverse-included modules for Ruby
- inherent-over-trait for Rust

It emits `Overrides` edges and retargets typed calls.

Public CLI surface:

```bash
rgctl -f json relations -e overrides
```

**Why it matters:** without MRO, a call to an overridden method can resolve to the wrong declaration, which corrupts blast radius, slicing, and review results.

**Design source:** `docs/design/tier1-callable-identity.md`.

### 3. SCIP overlay is completely missing

`scip_overlay.rs` loads a standard `.scip` protobuf index and merges compiler-exact `Calls` edges onto the graph. Only ambiguous or missing calls are upgraded; edges carry `resolved_via=scip`.

Public CLI surface:

```bash
rgctl discover . --scip path/to/index.scip
```

**Why it matters:** it is the bridge from tree-sitter heuristics to compiler-grade call resolution. It is also referenced by blast-radius and lossless rename limitations.

**Resolved:** the overlay now has [scip-overlay-design.md](../design/scip-overlay-design.md) and is linked from the algorithms page.

### 4. Dead-code detection is missing

`dead_code.rs` performs graph reachability from modeled roots and classifies:

- unused imports
- unreferenced functions
- unreferenced classes/structs/enums/interfaces
- unreferenced variables/constants
- unreferenced modules/type aliases

It has high/medium/low confidence tiers and traverses call/reference/inheritance/route/DI edges.

Public CLI surface:

```bash
rgctl -f json dead-code --confidence high
```

**Why it matters:** it is already a public guide and a question page, but the algorithms page never explains how it works.

### 5. Call-graph resolution is missing as a pipeline

The page jumps from extraction to blast radius. The missing middle is:

- callable identity / overload discrimination
- type inference
- MRO / override resolution
- SCIP overlay
- call bindings
- call-edge provenance

This is the layer that makes “every caller” meaningful. Without it, the page overstates what a simple AST call edge means.

### 6. Complexity metrics are missing

`complexity.rs` computes:

- cyclomatic complexity
- cognitive complexity
- lines of code
- low / medium / high / critical classification

`discover` reports average and high/medium counts, but the algorithms page does not explain the thresholds or that this is separate from centrality.

### 7. Framework/DI extraction is missing

The graph models `ExposesRoute` and `Injects` edges. These feed:

- blast radius from an HTTP entry point
- threat-model entry-point classification
- dead-code roots
- migration and review context

The algorithms page should name the framework extraction layer and its limits.

### 8. Co-change and merge are underdescribed

- `discover --with-git` produces `cochangeswith` relations; the page only mentions churn.
- `rgctl merge` is described as “combines snapshots” but the park-and-resolve identity/edge algorithm is not explained.

### 9. Semantic search is narrower on the page than in the product

The page says the default is offline vocab projection. That is accurate for the default, but the product also supports optional ONNX and code-daemon embedders. The page should state:

- default offline vocab path
- optional external/model-backed paths
- the recall/operational tradeoff
- no GPU requirement for the default

## Recommended page additions

### P0

1. **Symbol resolution and call graph** layer:
   - callable identity
   - C3/language-specific MRO
   - SCIP overlay
   - call bindings
2. **SCC condensation** as an explicit algorithm under blast radius.
3. **Dead-code reachability** section.
4. **Complexity metrics** section or a combined “code health” layer.

### P1

5. Framework route/DI extraction under extraction.
6. Co-change and merge details under temporal/multi-repo.
7. Optional semantic embedders.
8. Loop-carried data dependence.

### P2

9. Value origins, local value flow, environment flow — only if the page is meant to be an internal implementation inventory rather than a public architecture map.
10. Policy ledger details.

## Suggested new page structure

```text
Extraction and language semantics
  → callable identity
  → framework/route/DI extraction
  → MRO and override resolution
  → SCIP overlay
  → call bindings and type inference

Graph storage and topology

Reachability
  → SCC condensation (Kosaraju)
  → blast radius / bitset vs BFS

Program analysis
  → CFG
  → dominance
  → PDG / reaching definitions / loop-carried data
  → slicing
  → hybrid CPG
  → taint / OSV / OpenVEX / threat model

Code health and change
  → dead code
  → complexity
  → metrics / communities
  → migration
  → review / policy
  → co-change / merge
  → incremental / watch

Write-back
```

## Accuracy notes for whoever edits the page

- SCC is **Kosaraju**, not Tarjan.
- MRO is **not one algorithm everywhere**: C3 for Python, leftmost-base for C++, class-over-interface for several JVM/JS languages, Ruby modules, Rust inherent-over-trait. Do not label it simply “C3 MRO” without qualification.
- SCIP is a **Calls overlay**, not full semantic type resolution.
- Dead-code findings are **reachability + confidence tiers**, not proof of safe deletion.
- Complexity thresholds are cyclomatic: low ≤5, medium 6–10, high 11–20, critical >20.
- The semantic page must distinguish the default vocab path from optional ONNX/code-daemon paths.

## Residual gaps after implementation

The missing public algorithm sections and design docs are now present. Remaining gaps are quality and maintenance, not missing core content:

- **Per-section maturity/status** is represented by the new availability table rather than a badge on every section.
- **Dependency-cycle analysis** is now a dedicated section and design doc.
- **The design index** now lists every design doc in `docs/design/`.
- **Per-section validation links** are still in the design docs, not repeated on the algorithms page.
- **Type inference** has no standalone design doc; it is covered by `tier1-callable-identity.md` and `call-bindings.md`.
- Specialized identity notes (`module-qualified-symbols`, `field-callable-collision`, `java-lambda-identity-reuse`, `procedural-semantics`, `formal-entry-definitions`) are in the design index but not all are linked from the public page.
- The website keeps local snapshots of newly added design docs for CI; they must be kept in sync with the product repo.

