"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CapabilityGraph,
  type GraphSceneId,
} from "@/components/blast-radius-graph";
import { highlightLine, highlightRgctlInvocation } from "@/lib/code-highlight";
import { cn } from "@/lib/utils";

type Demo = {
  id: GraphSceneId;
  label: string;
  question: string;
  caption: string;
  copyText: string;
  lines: { kind: "cmd" | "out" | "json" | "gap"; text?: string }[];
};

const DEMOS: Demo[] = [
  {
    id: "blast-radius",
    question: "What breaks if I change priceShoppingCart?",
    label: "blast-radius",
    caption: "ecommerce-java · impact at depth 2",
    copyText:
      'cd rgctl-tests/ecommerce-java\nrgctl discover .\nrgctl -f json blast-radius "priceShoppingCart" --depth 2',
    lines: [
      { kind: "cmd", text: "discover ." },
      { kind: "out", text: "✓ graph built · reachability cached" },
      { kind: "gap" },
      {
        kind: "cmd",
        text: '-f json blast-radius "priceShoppingCart" --depth 2',
      },
      { kind: "out", text: "{" },
      { kind: "json", text: '  "schema_version": 2,' },
      { kind: "json", text: '  "target": { "symbol": "priceShoppingCart" },' },
      {
        kind: "json",
        text: '  "metrics": { "score": 14.2, "impact_zone_size": 4, "caller_depth_limit": 2 },',
      },
      {
        kind: "json",
        text: '  "topology": { "direct_callers": [{ "name": "CartController" }] }',
      },
      { kind: "out", text: "}" },
    ],
  },
  {
    id: "find",
    question: "Where is this function actually used?",
    label: "find",
    caption: "exact inventory · typed filters",
    copyText:
      "rgctl -f json find --type function --count-only",
    lines: [
      {
        kind: "cmd",
        text: "find --type function --count-only",
      },
      { kind: "out", text: "{" },
      { kind: "json", text: '  "schema_version": 2,' },
      { kind: "json", text: '  "total": 292,' },
      { kind: "json", text: '  "entities": [{ "name": "priceShoppingCart", … }]' },
      { kind: "out", text: "}" },
    ],
  },
  {
    id: "semantic",
    question: "Where is the checkout flow implemented?",
    label: "semantic",
    caption: "intent search over the graph",
    copyText:
      'rgctl -f json semantic query "checkout flow" --limit 5',
    lines: [
      {
        kind: "cmd",
        text: 'semantic query "checkout flow" --limit 5',
      },
      { kind: "out", text: "{" },
      {
        kind: "json",
        text: '  "hits": [{ "name": "priceShoppingCart", "score": 0.91 }]',
      },
      { kind: "out", text: "}" },
    ],
  },
  {
    id: "cpg",
    question: "Which lines actually affect the quantity calculation?",
    label: "slice",
    caption: "lazy CFG/PDG · program slice",
    copyText:
      "rgctl -f json slice CartService.java --line 54 --variable quantity",
    lines: [
      {
        kind: "cmd",
        text: "slice CartService.java --line 54 --variable quantity",
      },
      { kind: "out", text: "✓ CFG/PDG built on demand (or .rgctl/analysis/cfg_pdg.archive.bin)" },
      { kind: "out", text: "{" },
      {
        kind: "json",
        text: '  "nodes": 24, "data_deps": 11, "ctrl_deps": 8',
      },
      { kind: "out", text: "}" },
    ],
  },
  {
    id: "metrics",
    question: "What are the riskiest parts of this codebase?",
    label: "metrics",
    caption: "FastPageRank · churn · hotspots",
    copyText: "rgctl -f json metrics --pagerank\nrgctl -f json metrics --churn",
    lines: [
      { kind: "cmd", text: "metrics --pagerank" },
      { kind: "out", text: "{" },
      {
        kind: "json",
        text: '  "top": [{ "name": "CartController", "pr": 0.082 }]',
      },
      { kind: "out", text: "}" },
      { kind: "gap" },
      { kind: "cmd", text: "metrics --churn" },
      { kind: "out", text: '{ "hotspots": [{ "path": "CartService.java" }] }' },
    ],
  },
  {
    id: "taint",
    question: "Does untrusted input reach this sink?",
    label: "taint",
    caption: "source → sink · security paths",
    copyText:
      "cd your-repo\nrgctl discover . --with-taint --with-security",
    lines: [
      {
        kind: "cmd",
        text: "discover . --with-taint --with-security",
      },
      { kind: "out", text: "✓ taint index · CVE path tags ready" },
      { kind: "gap" },
      { kind: "cmd", text: "-f json cpg flows … --direction forward" },
      { kind: "out", text: '{ "paths": 3, "sinks": ["PaymentGateway"] }' },
    ],
  },
  {
    id: "vuln",
    question: "Are we affected by CVE-2022-42004 — and what's the threat path?",
    label: "vuln",
    caption: "OSV reachability · OpenVEX · threat model",
    copyText:
      "cd your-repo\nrgctl discover . --with-cfg --with-taint --with-security\nrgctl -f json vuln scan --offline\nrgctl -f json vuln threat-model --offline > .rgctl/threat-model.json",
    lines: [
      { kind: "cmd", text: "vuln scan --offline" },
      { kind: "out", text: "{" },
      { kind: "json", text: '  "cve": "CVE-2022-42004", "status": "affected",' },
      { kind: "json", text: '  "path": "HTTP entry → JNDI lookup",' },
      { kind: "out", text: "}" },
      { kind: "gap" },
      { kind: "cmd", text: "vuln threat-model --offline" },
      { kind: "out", text: "✓ OpenVEX affected · 3 STRIDE candidates" },
      { kind: "json", text: '  { "dfd": 12, "surfaces": 4, "evidence_refs": 38 }' },
    ],
  },
  {
    id: "communities",
    question: "What are the real subsystem boundaries?",
    label: "communities",
    caption: "Fast-Leiden · hub-stripped",
    copyText:
      "rgctl -f json communities list",
    lines: [
      {
        kind: "cmd",
        text: "communities list",
      },
      { kind: "out", text: "{" },
      {
        kind: "json",
        text: '  "communities": [{ "id": "12", "size": 48, "label": "cart" }]',
      },
      { kind: "out", text: "}" },
    ],
  },
  {
    id: "migration",
    question: "What should we extract first?",
    label: "migration",
    caption: "prioritized plan + review check",
    copyText:
      "cd your-repo\nrgctl discover . --export-migration-hints\nrgctl -f json review check --policy-file policy.json",
    lines: [
      { kind: "cmd", text: "discover . --export-migration-hints" },
      { kind: "out", text: "✓ wrote .rgctl/migration_plan.json" },
      { kind: "gap" },
      { kind: "cmd", text: "review check --policy-file policy.json" },
      { kind: "out", text: "✓ no blast-radius policy violations" },
    ],
  },
];

export function HeroDemoPanel({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const demo = useMemo(() => DEMOS[activeIndex] ?? DEMOS[0], [activeIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % DEMOS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  async function onCopy() {
    await navigator.clipboard.writeText(demo.copyText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] shadow-[0_1px_0_rgba(0,0,0,0.04)]",
        className,
      )}
    >
      <div className="border-b border-[var(--hairline)] px-5 py-4 sm:px-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
          Ask your codebase
        </p>
        <p className="mt-1.5 font-[family-name:var(--font-serif)] text-xl font-semibold leading-snug text-[var(--ink)] sm:text-2xl">
          {demo.question}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--mute)]">
            {demo.caption}
          </span>
          <div className="flex gap-1.5" aria-hidden>
            {DEMOS.map((d, index) => (
              <span
                key={d.id}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  index === activeIndex
                    ? "w-5 bg-[var(--primary)]"
                    : "w-1.5 bg-[var(--hairline)]",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="border-b border-[var(--hairline)] p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="font-[family-name:var(--font-mono)] text-[13.5px] leading-[2.05]">
            {demo.lines.map((line, i) => {
              if (line.kind === "gap") {
                return <div key={i} className="h-2.5" />;
              }
              if (line.kind === "cmd") {
                return (
                  <div key={i}>
                    <span className="tok-keyword">rgctl</span>
                    <span className="tok-plain"> › </span>
                    {highlightRgctlInvocation(line.text ?? "").map((tok, j) => (
                      <span key={j} className={`tok-${tok.kind}`}>
                        {tok.text}
                      </span>
                    ))}
                  </div>
                );
              }
              if (line.kind === "json") {
                return (
                  <div key={i}>
                    {highlightLine(line.text ?? "", "json").map((tok, j) => (
                      <span key={j} className={`tok-${tok.kind}`}>
                        {tok.text}
                      </span>
                    ))}
                  </div>
                );
              }
              return (
                <div key={i} className="text-[12.5px] text-[var(--mute)]">
                  {line.text}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="mt-5 rounded-md border border-[var(--hairline)] bg-[var(--canvas-soft)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--chip-border)] hover:bg-[var(--chip)] hover:text-[var(--chip-fg)]"
          >
            {copied ? "Copied" : "Copy commands"}
          </button>
        </div>

        <div className="bg-[var(--canvas)]/40 p-4 sm:p-5">
          <CapabilityGraph key={demo.id} sceneId={demo.id} />
        </div>
      </div>
    </div>
  );
}
