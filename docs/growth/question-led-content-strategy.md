# Question-led content strategy

**Goal:** make rgctl.io the clearest, most citable answer source for questions about code knowledge graphs, coding-agent context, impact analysis, migration, and security reachability.

**Constraint:** rgctl is a new project. There are no customer logos, public case studies, or controlled benchmarks yet. The strategy must earn trust through **reproducible local tests, demos, correctness work, open source, and honest limitations** — not invented social proof.

## Why question-led content

Search engines, answer engines, and coding agents increasingly retrieve **question → direct answer → supporting evidence** rather than reading a marketing narrative.

A question-led site:

- gives LLMs clean, extractable answer blocks
- matches how developers search (“how do I find every caller before a refactor?”)
- creates natural internal-link clusters
- makes comparison and evaluation pages possible without a sales team
- forces us to state limitations, which increases trust

The website should still tell a story. Questions should be the **spine**, not a wall of FAQ accordions.

## What the competition does well

Reviewed 2026-12-02.

| Site | Positioning | Strengths to learn from | Where rgctl can differ |
|---|---|---|---|
| [Codebase Memory MCP](https://deusdata.github.io/codebase-memory-mcp/) | Local MCP server for a persistent code/doc/infra graph | MCP-first, 17 tools, 46 client surfaces, local, MIT, visual Lens, FAQ, `llms.txt`, research preprint | rgctl can go deeper on program analysis: CFG/PDG, slicing, dominance, taint, migration, OSV/OpenVEX, 69 languages including mainframe |
| [Moderne](https://moderne.ai/) | Deterministic engine for estate-wide code changes | Enterprise outcomes, solutions by business problem, OpenRewrite/LST, case studies, logos, pricing, events | rgctl is not an estate-wide automated refactoring platform; position as the **code intelligence and evidence layer** for agents, not a Moderne replacement |
| [Graphify](https://graphify.com/) | Shared codebase context for agents and developers | Extremely clear outcome copy, 156k stars, download/repo metrics, logos, 20+ assistants, cross-repo graph, security/trust, comparisons | rgctl is MIT, local, and deeper on analysis; avoid competing on social proof or cloud breadth |
| [Code-Graph-RAG](https://code-graph-rag.com/) | “The IDE for AI agents” on enterprise monorepos | Graph edit algebra, transactions/undo, use-case pages, pilot/ROI/assessment funnel, security, comparisons | rgctl can differentiate on **multi-language analysis, security reachability, migration evidence, and review gates**; Code-Graph-RAG is strongest on graph edits |

### The gaps this exposes

1. **MCP-first discovery.** Codebase Memory and Graphify lead with MCP. If rgctl does not have a first-class MCP server, that is the biggest ecosystem gap.
2. **Client breadth.** Codebase Memory lists 46 client surfaces; Graphify lists 20+ assistants. rgctl mentions Cursor, Claude Code, Codex, Antigravity — good, but not a full compatibility matrix.
3. **Visual exploration.** CBM Lens and Graphify’s interactive graph make the category legible to non-terminal users.
4. **Outcome-led solutions.** Moderne and Code-Graph-RAG organize around business problems, not commands.
5. **Evaluation funnel.** Code-Graph-RAG has pilot, ROI calculator, readiness assessment; Moderne has pricing, case studies, events. rgctl has install and Discord.
6. **Searchable Q&A.** Codebase Memory has a strong “Common questions” block and `llms.txt`; rgctl’s `llms.txt` is command-heavy.

## rgctl positioning

Do not claim to be a better Moderne or Graphify. Claim the ground they do not own:

> **rgctl is the local, open-source code graph that proves what breaks, what is reachable, and what a change touches — across 69 languages, including legacy and mainframe code.**

Supporting pillars:

- **Proof over vibes:** resolved symbols and edges, not text matches
- **Depth:** CFG/PDG, slices, dominance, taint, reachability
- **Breadth:** Java, Kotlin, COBOL, PL/I, TypeScript, Python, Rust, and more
- **Agent-agnostic:** works with the assistant the team already uses
- **Local and auditable:** source stays on the machine; MIT
- **Migration and security:** OSV/OpenVEX, SARIF, policy gates, migration plans

## The question architecture

Each page should answer **one primary question** and 2–4 related questions.

### URL patterns

```text
/questions/what-is-rgctl/
/questions/does-rgctl-send-my-code-anywhere/
/questions/which-coding-agents-work-with-rgctl/
/compare/rgctl-vs-grep/
/compare/rgctl-vs-codebase-memory-mcp/
/compare/rgctl-vs-graphify/
/compare/rgctl-vs-moderne/
/compare/rgctl-vs-code-graph-rag/
/use-cases/pr-review/
/use-cases/impact-analysis/
/use-cases/legacy-modernization/
/use-cases/cve-reachability/
/use-cases/developer-onboarding/
/local-tests/
```

### Page template

```markdown
# Can rgctl find every caller before a refactor?

**Short answer:** Yes. rgctl resolves the target symbol and walks upstream
call edges to produce a ranked impact set, including indirect callers and
exposed entry points. It returns deterministic JSON, so an agent can gate an
edit on the result.

## What “every caller” means

...

## How to do it

```bash
rgctl discover .
rgctl -f json callers "com.example.Service.price" --depth 3
```

## What the result proves

...

## What it does not prove

...

## Related questions

- How is this different from grep?
- Can rgctl review the resulting PR?
```

The short answer must be **40–80 words**, self-contained, and factual. The rest of the page provides evidence and limitations.

### Answer block requirements

Each page should include:

- one H1 phrased as the question
- a direct answer in the first paragraph
- a `Last verified` date and rgctl version
- commands and expected output
- limitations / “when this is not the right tool”
- related questions
- canonical URL
- `TechArticle` or `FAQPage` schema where appropriate

Do not create thin pages that only restate the question. Every answer needs a command, output, or a link to a tested guide.

## Question map

### Category and evaluation

| Question | Intent | Target page |
|---|---|---|
| What is a code knowledge graph? | Education | `/questions/what-is-a-code-knowledge-graph/` |
| What is rgctl? | Category | `/questions/what-is-rgctl/` |
| Is rgctl free and open source? | Trust | `/questions/is-rgctl-open-source/` |
| Does rgctl send my code anywhere? | Security | `/questions/does-rgctl-send-code-anywhere/` |
| Which coding agents work with rgctl? | Integration | `/questions/which-coding-agents-work-with-rgctl/` |
| How do I evaluate rgctl in 10 minutes? | Evaluation | `/questions/evaluate-rgctl/` |
| What are the limitations of rgctl? | Honesty | `/questions/rgctl-limitations/` |

### Comparisons

| Question | Target page |
|---|---|
| rgctl vs grep / ripgrep | `/compare/rgctl-vs-grep/` |
| rgctl vs LSP | `/compare/rgctl-vs-lsp/` |
| rgctl vs Codebase Memory MCP | `/compare/rgctl-vs-codebase-memory-mcp/` |
| rgctl vs Graphify | `/compare/rgctl-vs-graphify/` |
| rgctl vs Moderne | `/compare/rgctl-vs-moderne/` |
| rgctl vs Code-Graph-RAG | `/compare/rgctl-vs-code-graph-rag/` |
| rgctl vs Sourcegraph | `/compare/rgctl-vs-sourcegraph/` |
| rgctl vs code2prompt / repomix | `/compare/rgctl-vs-context-dumpers/` |

Comparison pages must be factual, dated, link the competitor’s own docs, and include “when the other tool is the better choice.”

### Use cases

| Question | Target page |
|---|---|
| How do I find every caller before a refactor? | `/use-cases/impact-analysis/` |
| Can rgctl review a pull request? | `/use-cases/pr-review/` |
| Can rgctl find dead code? | `/use-cases/dead-code/` |
| Can rgctl assess CVE reachability? | `/use-cases/cve-reachability/` |
| Can rgctl plan a monolith migration? | `/use-cases/legacy-modernization/` |
| Can rgctl help onboard engineers? | `/use-cases/developer-onboarding/` |
| Can rgctl explain architecture? | `/use-cases/architecture/` |

### Technical

| Question | Target page |
|---|---|
| How does rgctl index a repository? | `/questions/how-rgctl-indexes/` |
| What languages does rgctl support? | `/docs/languages/` |
| What is CFG/PDG, and why does it matter? | `/questions/what-is-cfg-pdg/` |
| How does rgctl keep the graph current? | `/questions/how-rgctl-watch-works/` |
| How does rgctl compare to text search? | `/compare/rgctl-vs-grep/` |
| How large a repository can rgctl handle? | `/local-tests/` |

### Operations

| Question | Target page |
|---|---|
| How do I install rgctl on macOS or Linux? | `/install/` |
| How do I use rgctl in CI? | `/questions/rgctl-in-ci/` |
| How do I enforce an architecture policy? | `/docs/guides/ci-policy-checks/` |
| How do I upgrade or update the graph? | `/questions/updating-rgctl/` |

## Comparison-page rules

1. Date the comparison and list versions.
2. Link both products’ documentation.
3. Use a table for capabilities, but explain nuance below it.
4. Include **“Choose X when…”** and **“Choose rgctl when…”**.
5. Never claim a competitor is bad; claim a different fit.
6. Do not compare unaudited social proof. Compare workflows and evidence.
7. Update quarterly or when either product changes.

## Make the site easy for LLMs to cite

### `llms.txt`

The current [`public/llms.txt`](https://rgctl.io/llms.txt) is a strong capability and CLI index. Add a **Questions** section:

```markdown
## Questions

### What is rgctl?
rgctl is a local, open-source code knowledge graph for coding agents...
Canonical: https://rgctl.io/questions/what-is-rgctl/

### Does rgctl send my code anywhere?
No. Source analysis and graph storage run locally...
Canonical: https://rgctl.io/questions/does-rgctl-send-code-anywhere/

### Which agents work with rgctl?
...
```

Keep it short and link to the full answer. Consider `llms-full.txt` for the complete corpus.

### Machine-readable structure

- Use semantic HTML: one H1, ordered H2/H3, real lists and tables.
- Put the answer in the first paragraph, not after a hero animation.
- Add `TechArticle` JSON-LD with `dateModified`, `author`, `about`.
- Add `FAQPage` only where the page genuinely is an FAQ; do not expect guaranteed Google rich results.
- Keep content available without JavaScript.
- Include stable canonical URLs and a visible “last verified” date.
- Add new question pages to `sitemap.xml`.
- Keep `robots.txt` open to AI crawlers; do not block retrieval.

### Answer-engine measurement

Track:

- AI referrers in Umami (`chat.openai.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`)
- search impressions for question queries
- manual citations in ChatGPT/Perplexity/Claude/Gemini
- click-through to install and guides
- “answer → next step” conversion

## Content operations

- Every guide gets a **TL;DR question** and 3 “common questions” at the bottom.
- Every new feature gets one `Use case` page and one `Compare` page if a real alternative exists.
- One maintainer owns factual accuracy and the “last verified” date.
- No AI-generated thin pages. Each page must include a command, output, or tested workflow.
- Revisit comparisons quarterly.
- Link question pages to guides, and guides back to the relevant question.

## Revised roadmap

### P0 — next 2 weeks

1. Fix benchmark wording: “local-machine test”, not “benchmark”.
2. Rewrite the homepage around one primary question and a direct answer.
3. Publish 8 core questions:
   - What is rgctl?
   - Does rgctl send code anywhere?
   - Which agents work with rgctl?
   - How is rgctl different from grep?
   - Can rgctl find every caller before a refactor?
   - Can rgctl review a PR?
   - Can rgctl find dead code?
   - Can rgctl assess CVE reachability?
4. Update `llms.txt` with Q&A and canonical links.
5. Add question pages to the sitemap.
6. Add a local-test page with hardware, commands, and limitations.
7. Add TL;DRs to the top guides.

### P1 — next 4–6 weeks

8. Publish comparisons vs Codebase Memory MCP, Graphify, Moderne, Code-Graph-RAG, and grep.
9. Publish use-case pages for impact analysis, PR review, migration, and security.
10. Add a real docs hub and glossary.
11. Add `llms-full.txt`.
12. Add a “choose your path” section for evaluators, developers, and modernization teams.
13. Recruit design partners and publish anonymized learnings.

### P2 — once evidence exists

14. Add customer references, logos, and case studies only with permission.
15. Add a controlled benchmark with repeatable methodology and multiple environments.
16. Add interactive product tour and visual graph.
17. Localize based on actual search/analytics demand.

## What not to do

- Do not call a single-machine timing a benchmark.
- Do not claim “battle-tested” without production users.
- Do not publish comparison pages without dates and sources.
- Do not create 100 thin question pages with the same answer.
- Do not use competitor trademarks in a way that implies endorsement.
- Do not hide limitations; they are a trust signal for senior engineers.
