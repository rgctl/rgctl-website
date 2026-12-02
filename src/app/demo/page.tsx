import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { DemoMedia } from "@/components/demo-media";
import { DemoPlayground } from "@/components/demo-playground";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getDemoYouTubeId } from "@/lib/youtube";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Demo",
  description:
    "Watch rgctl index a real repository, trace blast radius, slice CFG/PDG, and query compact JSON in recorded and interactive demos.",
  alternates: { canonical: "/demo/" },
  ...socialMetadata({
    title: "See rgctl in action — graph queries in a real terminal",
    description:
      "A terminal walkthrough plus interactive agent scenarios: discovery, blast radius, CPG slices, and JSON queries.",
    path: "/demo/",
  }),
};

export default function DemoPage() {
  const agentYouTubeId = getDemoYouTubeId("agent");
  const cliYouTubeId = getDemoYouTubeId("cli");

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Badge className="mb-4">Recorded + interactive</Badge>
      <h1 className="text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
        See rgctl in action
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--body)]">
        Three ways to see the graph: the dashboard, an agent answering a real
        change question, and the CLI walkthrough behind the same work.
      </p>

      <Tabs defaultValue="dashboard" className="mt-10">
        <TabsList className="h-auto w-full justify-start rounded-lg border-[var(--hairline)] bg-[var(--canvas-soft)] p-1 sm:w-auto">
          <TabsTrigger value="agent" className="px-4 py-2 text-sm">
            1. Agent walkthrough
          </TabsTrigger>
          <TabsTrigger value="cli" className="px-4 py-2 text-sm">
            2. CLI walkthrough
          </TabsTrigger>
          <TabsTrigger value="dashboard" className="px-4 py-2 text-sm">
            3. Dashboard
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="mt-6">
          <p className="max-w-2xl text-sm text-[var(--body)]">
            Architecture → communities → taint → CFG/PDG → blast radius → Ask,
            recorded on the 960,381-node metasfresh fixture.
          </p>
          <div className="mt-5">
            <DemoMedia
              kind="dashboard"
              className="mx-auto max-w-5xl"
              caption="rgctl dashboard — the whole graph, the community overlay, taint paths, CFG/PDG, blast radius, and Ask. Recorded on the metasfresh fixture."
            />
          </div>
        </TabsContent>

        <TabsContent value="agent" className="mt-6">
          <p className="max-w-2xl text-sm text-[var(--body)]">
            Seven questions drive one continuous agent session: orientation,
            change planning, data flow, architecture, migration, review, and
            vulnerability reachability. The agent chooses the rgctl commands and
            carries the graph evidence forward.
          </p>
          <div className="mt-5">
            <DemoMedia
              kind="agent"
              youtubeId={agentYouTubeId}
              className="mx-auto max-w-5xl"
              caption="Agent walkthrough — seven questions, one session. The agent chooses the commands and uses the graph evidence across orientation, change, data flow, architecture, migration, review, and security."
            />
          </div>
        </TabsContent>

        <TabsContent value="cli" className="mt-6">
          <p className="max-w-2xl text-sm text-[var(--body)]">
            The command-level tour on the in-tree{" "}
            <code className="font-mono text-sm">ecommerce-java</code> fixture:
            discover, status, find, callers, blast-radius, communities, PageRank,
            Hybrid CPG, slicing, clones, semantic search, policy gates, and agent
            skills.
          </p>
          <div className="mt-5">
            <DemoMedia
              kind="cli"
              youtubeId={cliYouTubeId}
              className="mx-auto max-w-5xl"
              caption="CLI walkthrough — the command surface behind the agent workflow."
            />
          </div>
        </TabsContent>
      </Tabs>

      <p className="mx-auto mt-4 max-w-5xl text-sm text-[var(--mute)]">
        rgctl is CLI-first for coding agents; an interactive Universe architecture UI is also available when you run{" "}
        <code className="font-mono text-xs">rgctl discover . --with-universe</code> followed by{" "}
        <code className="font-mono text-xs">rgctl serve --open</code>.
      </p>

      <h2 className="mt-16 text-2xl tracking-tight text-[var(--ink)]">
        Interactive agent pack scenarios
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--body)]">
        Prompt → tool call → schema-aligned JSON → reasoning (blast-radius,
        Fast-Leiden communities, lazy <code className="font-mono text-xs">slice</code>,
        fragment clones, <code className="font-mono text-xs">review check</code>).
      </p>
      <div className="mt-8">
        <DemoPlayground />
      </div>
    </div>
  );
}
