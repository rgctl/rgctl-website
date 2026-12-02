# Website consumability review

**Scope:** Public rgctl.io pages reviewed on 2026-12-02 at 1440×900 and 390×844.  
**Audience lens:** engineering leaders, platform/security leads, technically curious non-specialists, and developers evaluating rgctl.  
**Method:** source review plus live desktop/mobile screenshots. No user-testing data or private analytics were available.

## Executive verdict

The site is **credible, fast, well-designed, and excellent for developers already looking for a code graph**. It is **not yet consumable by tech leaders or a general technical audience**.

| Audience | Current score | Verdict |
|---|---:|---|
| Developer already searching for this category | 8/10 | Enough clarity to install; very strong depth |
| Engineering leader evaluating risk/ROI | 4/10 | Jargon-first, no outcome-led story, no framed local evidence above the fold |
| General technical reader | 3/10 | “Code knowledge graph”, “grep”, “CFG/PDG”, “Fast-Leiden” arrive before a plain explanation |
| Overall visual quality | 8/10 | Clean editorial system; strong typography and spacing |
| Conversion for non-developers | 3/10 | Every primary CTA is “Install”; no demo-first or “talk to us” path |

**Important constraint (new project):** rgctl does not yet have customer logos, public case studies, or testimonials. The recommendations below deliberately replace customer proof with **reproducible proof**: clearly framed local tests, demos, open-source artifacts, correctness tests, reference workflows, and a design-partner program. Do not fabricate social proof or present internal projects as customer deployments.

**Core problem:** the homepage sells the mechanism (“code knowledge graph”, “compact JSON”, “fewer tokens”) before it sells the outcome (“AI changes that do not break production”, “faster reviews”, “code never leaves your environment”).

**Biggest quick win:** rewrite the hero and first three sections around the problem, the outcome, and a 2-minute visual explanation. Then let developers continue into commands and local test notes.

## What is already working

- The visual system is distinctive: serif headlines, restrained palette, generous spacing, and a developer-native terminal aesthetic.
- The terminal and agent demo make the product concrete for developers.
- Local-machine timings on Linux kernel, rustc, and metasfresh are useful proof, provided they are clearly labeled as local observations rather than controlled benchmarks.
- Projects and Community are the most human pages; “Come say hello” is the warmest copy on the site.
- Open source, MIT, Rust, and local execution are trust signals, but they are underused.
- The guide library is deep and already has video walkthroughs, which is rare.
- Mobile layout is mostly responsive and readable, not a shrunken desktop.

## Page-by-page review

### Home

**For developers:** strong. The headline, terminal, CTA, and interactive demo answer “what is this and how do I try it?” quickly.

**For leaders:** weak above the fold.

Current hero:

> A code knowledge graph built for agents

> Stop making your coding agent grep in the dark. rgctl indexes call paths and dependencies once, then answers impact questions in compact JSON — so Cursor, Claude Code, and Codex use fewer tokens and make fewer confident mistakes.

What a leader hears:

- “knowledge graph” — abstract
- “grep” — assumes terminal familiarity
- “compact JSON” — implementation detail
- “tokens” — an AI-cost metric, not a business outcome
- “agents” — tools, not a team problem

Missing in the first viewport:

- the human problem: AI changes are fast but can miss hidden dependencies
- the business outcome: fewer broken changes, faster reviews, lower AI cost
- who it is for: platform teams, staff engineers, migration/security leads
- proof: a clearly labeled local-machine test, a visual before/after, or a public demo — not customer logos, since this is a new project
- a non-install action: “watch the 2-minute overview”

The page then moves into:

1. “See it run in a real terminal” — 77-second VHS walkthrough
2. “Why rgctl instead of grep?”
3. “Observed locally”
4. “What sets it apart” — a 3×3 matrix of commands and graph terminology
5. “From prompt → graph facts → edit”
6. Community CTA

This is a developer evaluation path, not an executive evaluation path. The local-machine evidence (“Observed locally”) is buried after a terminal video and a grep comparison. The capability matrix is command-first: `discover`, `find · callers`, `semantic`, `blast-radius`, `cpg · slice · inspect`, `taint · security`, `communities`, `metrics`, `migration · review`.

**Recommendation:** keep this material, but move it below a leader-friendly narrative.

### Guides

`/docs/` redirects to `/docs/guides/`, so there is no documentation home. The guides landing page begins with:

> Which fixture should I use?

That is an internal contributor/developer setup question, not an entry point for an evaluator. A leader sees `rgctl-tests/ecommerce-java`, `example/coolstore-weblogic`, `scripts/fetch-profile-repos.sh`, and `example/metasfresh-4.9.8b` before seeing a single outcome.

The cards are organized by command names and internal categories. They are useful for reference but do not answer:

- Where do I start if I am evaluating rgctl?
- Which guide shows the business value?
- What can I read in five minutes?
- Which path is for a developer, reviewer, security lead, or migration lead?

**Recommendation:** add role/outcome paths and move fixture selection into a “Developer setup” subsection.

### Guide detail page

The agent video is prominent at the top, which is good. But it is followed immediately by a dense “Introduction” and command-level detail. There is no:

- one-paragraph executive summary
- “who this is for”
- “what you will learn”
- “what outcome this demonstrates”
- prerequisites in plain language
- “skip to the technical walkthrough” link

For a leader, the video is a 60–90 second investment with no textual summary to scan. For a general reader, the sidebar and headings are a wall of terminology.

**Recommendation:** add a TL;DR above the technical content:

> **In one minute:** A coding agent needs to change a pricing function. rgctl shows every caller and exposed endpoint before the edit, so the agent can produce a review-ready risk summary instead of guessing.

### Install

Excellent for a developer who already decided to install. Poor for a leader or curious reader:

- no OS selector or package-manager alternatives above the fold
- no “what happens after install?”
- no “not a developer? watch the demo” path
- no “code stays on your machine” reassurance
- no troubleshooting or verification section

The page is almost entirely a command sequence. A non-developer has no reason to stay.

**Recommendation:** split into “Evaluate” and “Install”. Add a short “What this does” paragraph and a demo link before the terminal.

### Demo

The first fold is a 77-second terminal recording. In the captured live view, the video area is largely a blank dark terminal frame with no clear poster or play affordance, which makes the page feel broken before it starts.

For leaders, a terminal recording is the least consumable format. The interactive agent prompt below is good, but still framed as a developer playground.

**Recommendation:** make the demo page a **2-minute narrated product tour** with chapters:

1. The problem: AI edits without a map
2. Index once
3. Ask what breaks
4. Prove the change
5. Ship with evidence

Keep the terminal VHS below the fold for developers. Add a real poster frame, transcript, and captions.

### Agents

The “Built for coding agents” page is clear for the agent-curious developer. It names Cursor, Claude Code, Codex, and Antigravity and shows a four-step install.

For leaders, “agent pack” and “slash commands” are implementation details. The page does not answer:

- Does this work with our existing assistant?
- Does our source code leave our environment?
- What changes for the team after setup?
- How is this governed or audited?

**Recommendation:** lead with “Works with the assistants your team already uses” and a local/private execution proof. Move install steps below.

### Projects

This is the most leader-friendly page. “Projects in the rgctl family” connects the engine to migIQ (migration harness) and the PR Reviewer Agent (review workflow). The “Built something? Show it off” section is inviting.

Weaknesses:

- only two projects
- no measured outcomes, screenshots, or reproducibility notes
- “Experimental” and “Reference deployment” labels reduce confidence
- no “how this was built / what it proves” depth

**Recommendation:** turn one project into a **reproducible reference workflow**: the problem, the exact commands, the inputs, the output, what rgctl contributed, and what is still experimental. Do not label it a customer case study.

### Community

The strongest tone on the site: human, low-pressure, welcoming. “Come say hello” and “Start wherever you are” are good.

Missing:

- upcoming events or office hours
- code of conduct link
- explicit “no contribution is too small” examples
- a link back to the GitHub Discussion that started the conversation

**Recommendation:** keep the structure; add events/office hours and a “good first issue” link.

### Languages

The 69-language matrix is impressive proof, but presented as a technical coverage table. For a leader, the story is:

- mixed Java/Kotlin/COBOL estates
- mainframe modernization
- M&A and multi-language repositories
- why coverage reduces blind spots

**Recommendation:** add business framing above the matrix and link to migration/security guides.

### Docs hub

There is no `/docs/` hub; it redirects to guides. The site lacks a place that explains:

- core concepts and glossary
- how the pieces fit together
- which guide to read for which job
- what is stable vs experimental

**Recommendation:** create a real docs landing page with three paths: “Evaluate”, “Use”, “Operate/contribute”.

## Cross-cutting issues

### 1. The value proposition starts at the mechanism

The site assumes the reader believes a code knowledge graph is valuable. Leaders believe in:

- fewer production incidents
- faster code review
- lower AI/cloud spend
- faster onboarding
- auditability and compliance
- safer migrations
- keeping source code private

Lead with those.

### 2. No audience segmentation

Developers, engineering leaders, security teams, migration teams, and contributors all get the same path: install. Add explicit persona entry points:

- **Engineering leaders:** why now, outcomes, proof, security
- **Platform teams:** deployment, supported agents, local execution
- **Developers:** install, guides, demo
- **Security/migration:** reachability, audit evidence, legacy coverage

### 3. Jargon density

Frequently used without definition:

```text
code knowledge graph · grep · compact JSON · tokens · agent pack
blast radius · CFG · PDG · CPG · Fast-Leiden · PageRank
betweenness · mmap · schema_version · MCP · DDL · OpenVEX
```

Do not remove it; **layer it**. Add a plain-language phrase first, then the technical term in a tooltip or expandable “Technical details”.

### 4. Install is the only primary CTA

Every page pushes “Install”. Leaders need a lower-commitment next step:

- Watch the 2-minute overview
- See a real before/after
- Read the security model
- Talk to the maintainers

Keep Install as the developer CTA; make it secondary in the global header for non-developer paths.

### 5. Proof is thin and buried — which is normal for a new project

rgctl has no customer logos, public case studies, or testimonials yet. That is not a reason to invent them. The proof available today is:

- local-machine timings (Linux kernel, rustc, metasfresh), clearly labeled as one machine and not a benchmark
- a public demo and demo repository
- open-source code, MIT license, and local execution
- correctness tests and design docs
- factual integration support for coding agents
- maintainer expertise and a clear origin story

“Observed locally” appears below the terminal video and grep comparison. Move **framed local evidence** up; leave customer proof for later.

### 6. Security and privacy are under-marketed

For leaders, “your code never leaves your environment” may matter more than token savings. The site should say this near the hero and on a dedicated security page:

- local execution
- no source upload
- open-source auditability
- deterministic outputs
- MIT license
- enterprise deployment options

### 7. Mobile navigation and code blocks

At 390px, the secondary nav is horizontally scrollable but has no affordance; “Community” is visually cut off. The hero terminal wraps the install command across lines (`| sh` on its own line), which looks broken.

Fix:

- use a drawer or a “More” menu on small screens
- keep Install and GitHub visible
- make code blocks horizontally scrollable or reduce the command set on mobile
- test at 320px and 390px

### 8. Demo first frame

The demo video shows a blank dark terminal before playback. Use a designed poster frame with a headline, play button, duration, and captions. Do not rely on the video element to communicate that content exists.

### 9. No concept layer

There is no glossary, “How it works” diagram, or “Code graph 101” page. A leader should understand the product without reading a command reference.

### 10. No conversion instrumentation

The site has Umami pageviews but no clear event model for demo plays, install copies, GitHub clicks, or guide completion. Add events before redesigning so changes can be measured.

## Proposed homepage narrative

### Hero

> **Make AI-assisted changes safe enough to ship.**
>
> Coding agents are fast. They still miss the dependencies that break production. rgctl gives them a map of your codebase — every caller, endpoint, and data path — before they edit.
>
> [Watch the 2-minute overview] [See how it works]
>
> Open source · MIT · runs locally · works with Claude Code, Cursor, and Codex

For developers, add a secondary link:

> Prefer the terminal? Install rgctl →

### Section 2 — The problem

> **The agent sees the file. It does not see the system.**
>
> A refactor can touch a controller, a queue consumer, and an external API. Grep finds names; it does not prove what is reachable. The result is confident edits, late review surprises, and “how did we miss that?”

Three cards:

- Hidden call paths
- Missed external entry points
- Reviewers reconstructing impact by hand

### Section 3 — What rgctl does

A simple three-step diagram:

```text
Index once  →  Ask what connects  →  Prove the change
```

Plain-language explanation under each:

- **Index once:** build a map of calls, dependencies, routes, and data flow.
- **Ask what connects:** the agent asks in natural language and gets deterministic graph facts.
- **Prove the change:** review impact, tests, and policy evidence before merging.

### Section 4 — What changes for the team

Four outcome cards:

- **Fewer broken changes:** every upstream caller and entry point is visible.
- **Faster reviews:** reviewers start with a risk summary, not a blank diff.
- **Lower AI cost:** compact graph answers replace whole-file context.
- **Safer migrations:** dependency-ordered plans and reachability evidence.

Each card links to a guide or project.

### Section 5 — Proof we can honestly show today

- **Local-machine timing strip:** Linux kernel, rustc, metasfresh — one machine, with hardware and commands, explicitly not a benchmark
- **A 2-minute demo** and a public demo repository
- **Open-source proof:** MIT, local execution, source available
- **Reference workflows:** migIQ and PR Reviewer, clearly labeled reference/experimental
- **Integration support:** Claude Code, Cursor, Codex, and others as text links (use logos only with permission)
- **Maintainer story:** why rgctl exists and what it is designed to fix

No customer logos, quotes, or case studies until real users consent to be referenced.

### Section 6 — Choose your path

Three cards:

- **I’m evaluating rgctl** → 2-minute overview, security, local test notes
- **I’m a developer** → install, quickstart, CLI reference
- **I’m modernizing a legacy system** → migration guide, 69 languages, mainframe coverage

### Section 7 — Technical depth

Keep the existing capability matrix, terminal, and local timing details here, under a heading like “Under the hood”. Developers will scroll; leaders can stop at proof.

## Navigation and information architecture

Current nav:

```text
Guides · Languages · Agents · Projects · Demo · Community
```

This is developer/reference-centric. Consider:

```text
Why rgctl · Solutions · Docs · Demo · Community · GitHub · Install
```

`Solutions` can hold:

- AI code review
- Legacy modernization
- Security and reachability
- Platform engineering
- Architecture governance

Add a real `/docs/` hub with:

- Evaluate
- Use
- Operate
- Contribute
- Glossary

Footer additions:

- Why rgctl
- Security
- Local test notes
- About/contact
- Status
- Privacy

## Page-level recommendations

### Home

- Rewrite hero around the failure mode and outcome.
- Add demo-first CTA.
- Add “What is a code knowledge graph?” in 2–3 plain sentences.
- Move local test notes and projects up.
- Rename capability rows to outcomes; keep commands as secondary labels.
- Add a security/local-execution proof.
- Reduce first-viewport jargon by 80%.

### Guides

- Move “Which fixture should I use?” into a developer setup section.
- Add three paths: Evaluate, Build, Modernize.
- Change card titles to outcomes, e.g. “Find every caller before a refactor” rather than “Blast Radius Analysis”.
- Add time estimates and audience labels.
- Add a “Start here” 3-guide sequence.

### Guide detail

- Add a TL;DR box at the top.
- Add “Who this is for” and “What you’ll learn”.
- Add an “In plain English” callout before the formal definition.
- Add “Skip to the technical walkthrough”.
- Add related guide/project links.
- Add author and last-updated.

### Install

- Add a two-tab layout: **Evaluate** vs **Install**.
- Add OS tabs, Homebrew/Docker/npm options, and verification.
- Add “source stays local” reassurance.
- Add a “Need help?” Discord/Discussions link.
- For leaders: “Not ready to install? Watch the overview.”

### Demo

- Replace the first fold with a 2-minute narrated product tour.
- Add chapters and a transcript.
- Keep the terminal recording as “Deep dive”.
- Use a designed poster, not a blank video frame.
- Add captions/voiceover in the same style as the guide videos.

### Agents

- Lead with supported assistants and privacy.
- Explain “agent pack” as “a small set of skills that teach your assistant to use the graph”.
- Show a before/after prompt.
- Keep setup steps below.

### Projects

- Turn migIQ and PR Reviewer into reproducible reference workflows.
- Add a result metric, screenshot, and exact commands.
- Add “how it works / what is experimental” pages.
- Keep the community showcase CTA.

### Community

- Keep the tone.
- Add upcoming office hours or events.
- Add code of conduct and good-first-issue links.

### Languages

- Add the business story: mixed estates, mainframe, M&A, migration.
- Make the matrix filterable by tier and language.
- Link to migration/security guides.

## Visual and UX fixes

| Issue | Recommendation |
|---|---|
| Mobile nav cuts “Community” | Drawer or “More” menu; keep Install/GitHub visible |
| Hero install command wraps awkwardly | Horizontal scroll or shorter command on mobile |
| Demo poster is blank | Designed poster with play button and duration |
| Dense 3×3 matrix | Collapse technical detail; plain-language row headings |
| Low-contrast small labels | Audit `--mute` at 11–13px; meet WCAG AA |
| No visual “how it works” | Add a 3-step diagram before the command matrix |
| Long guide pages | Sticky “On this page” + TL;DR |
| No audience cues | Persona cards, badges, role-based paths |
| Huge video above guide text | “Skip to technical details” and transcript |

## Content model to adopt

For every major page, answer these in order:

1. **Who is this for?**
2. **What problem does it solve?**
3. **What outcome should I expect?**
4. **How does it work in plain English?**
5. **What is the proof?**
6. **How do I try it?**
7. **Where do I go deeper?**

For every technical term, use:

> **Plain phrase** (technical term) — one-sentence definition.

Example:

> **Impact map** (blast radius) — every place that can reach the function you are about to change.

## Prioritized roadmap

### P0 — next 1–2 weeks

1. Rewrite the homepage hero and add a demo-first CTA.
2. Add a plain-language “What is rgctl?” and “The problem” section above the capability matrix.
3. Create a 2-minute narrated overview for the demo page; add a poster and transcript.
4. Fix mobile nav and code wrapping.
5. Add a TL;DR block to every guide.
6. Move “Which fixture?” below an evaluator-facing intro on the guides page.

### P1 — next 3–6 weeks

7. Add role-based paths: Evaluate, Build, Modernize, Secure, Operate.
8. Create a security/trust page: local execution, no source upload, MIT, deterministic outputs.
9. Turn one project into a reproducible reference workflow with observed metrics.
10. Add a real `/docs/` hub and glossary.
11. Add outcome-led guide titles and time estimates.
12. Add CTA event tracking in Umami: demo play, install copy, GitHub/Discord click.

### P2 — next 6–12 weeks

13. Add solutions pages: AI code review, legacy modernization, platform engineering.
14. Add comparison pages: rgctl vs grep, LSP, Sourcegraph, code2prompt.
15. Add a visual product tour with interactive graph.
16. Collect customer logos/testimonials only with explicit permission once real users exist; start a design-partner program now.
17. Add localization after analytics shows demand.

## Suggested metrics

Track before/after the redesign:

- homepage scroll depth to proof section
- demo play rate and completion rate
- install command copy rate
- GitHub click-through
- Discord click-through
- guide bounce rate and TL;DR click-through
- path from guide → install/project
- source/locale mix from Umami

A simple starting target:

```text
Homepage → demo play: 15%
Demo → install/GitHub: 20%
Guide → related guide: 25%
Install copy: 5% of qualified developer sessions
```

## Final assessment

The site does not need a visual redesign. It needs a **narrative redesign**:

- Lead with the risk and the outcome, not the graph.
- Explain the graph in plain language.
- Make **reproducible proof** visible early; do not fake customer proof.
- Give leaders a demo-first path and developers an install-first path.
- Keep the deep technical material behind a clear “under the hood” layer.

The existing craft is good enough that these changes can be made with copy, section order, and a few new pages rather than a rebuild.


## Revised proof plan for a new project

A new project cannot borrow credibility. It can earn it by making claims reproducible.

### 1. Publish a local-machine test page

Create `/local-tests/` (or `/notes/local-timings/`) with:

- exact hardware and OS
- rgctl commit and version
- dataset and commit
- commands used
- wall-clock timings and graph sizes
- raw JSON output
- a note that these are single-machine observations, not a controlled benchmark

Frame the current numbers as **“observed on our test machine”**, not **“benchmarked at scale”** or **“battle-tested by customers”**. A benchmark requires repeatable methodology, multiple environments, and comparison baselines; do not claim one until that exists.

### 2. Make the demo repository the proof

- One public repository with a known, realistic failure case.
- A before/after: agent with grep vs agent with rgctl.
- A transcript of the exact prompts.
- A short video showing the same task.

### 3. Show the correctness work

Leaders and senior engineers trust tests more than marketing. Add a short “How we validate rgctl” page:

- correctness fixtures
- graph invariants
- language conformance tests
- snapshot / regression tests
- known limitations

This is more credible for a new project than a logo wall.

### 4. Turn internal projects into reference workflows

migIQ and the PR Reviewer Agent are reference implementations, not customer case studies. For each:

- the problem
- architecture diagram
- exact commands
- sample input/output
- what is experimental
- what rgctl contributed
- what is not yet proven

### 5. Start a design-partner program

Recruit 5–10 teams with real repositories and painful review/migration problems. Offer white-glove onboarding in exchange for feedback and, only with permission, a future reference. Publish anonymized learnings even before names.

### 6. Tell the maintainer story

For a new project, “who built this and why” is legitimate proof. Add a short origin story:

- what broke with grep/file-dumping agents
- why a graph was the right abstraction
- what the team deliberately optimized for
- what is still hard

### 7. Use integrations carefully

“Works with Claude Code, Cursor, and Codex” is a factual integration claim, not customer proof. Use text links by default; use third-party logos only under their brand guidelines and with permission.

## Revised roadmap

### P0 — now

1. Rewrite the hero around the failure mode and outcome.
2. Add “The problem” and “What rgctl does” above the capability matrix.
3. Add a 2-minute narrated overview with poster and transcript.
4. Fix mobile nav and code wrapping.
5. Add guide TL;DRs.
6. Publish a local-machine test page, clearly framed as a single-machine observation.
7. Move “Which fixture?” below an evaluator intro.

### P1 — next 3–6 weeks

8. Add role-based paths.
9. Add a security/trust page: local execution, no source upload, MIT, deterministic outputs.
10. Publish one reference workflow with exact commands.
11. Add a real docs hub and glossary.
12. Add outcome-led guide titles and time estimates.
13. Add Umami CTA events.
14. Recruit design partners.

### P2 — once there is evidence

15. Solutions pages: AI code review, legacy modernization, platform engineering.
16. Comparison pages: rgctl vs grep, LSP, Sourcegraph, code2prompt.
17. Interactive product tour.
18. Customer references, logos, and case studies — only with explicit permission.
19. Localization after analytics shows demand.

## What not to do

- Do not invent logos, quotes, customer counts, or “trusted by” claims.
- Do not call migIQ or PR Reviewer a customer case study.
- Do not describe local-machine timings as benchmarks or production deployments.
- Do not use “battle-tested” unless there are real production users.
- Do not hide that the project is early; make “early, open source, reproducible” part of the positioning.
