import { DISCORD_INVITE } from "@/lib/utils";

export const primaryNav = [
  { href: "/docs/guides/", key: "primary.guides" },
  { href: "/questions/", key: "primary.questions" },
  { href: "/docs/languages/", key: "primary.languages" },
  { href: "/agents/", key: "primary.agents" },
  { href: "/projects/", key: "primary.projects" },
  { href: "/demo/", key: "primary.demo" },
  { href: "/community/", key: "primary.community" },
] as const;

export const footerLearn = [
  { href: "/docs/guides/", key: "primary.guides" },
  { href: "/questions/", key: "footer.questions" },
  { href: "/docs/algorithms/", key: "footer.algorithms" },
  { href: "/docs/glossary/", key: "footer.glossary" },
  { href: "/security/", key: "footer.security" },
  { href: "/docs/languages/", key: "footer.languages" },
  { href: "/install/", key: "footer.install" },
  { href: "/docs/user-guide/", key: "footer.userGuide" },
] as const;

export const footerAgents = [
  { href: "/agents/", key: "footer.agentOverview" },
  { href: "/projects/", key: "footer.projects" },
  { href: "/docs/AGENTS/", key: "footer.agentsMd" },
  { href: "/docs/json-api/", key: "footer.jsonApi" },
] as const;

export const footerContribute = [
  {
    href: DISCORD_INVITE,
    key: "footer.discord",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/blob/main/CONTRIBUTING.md",
    key: "footer.contributing",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/issues",
    key: "footer.issues",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/discussions",
    key: "footer.discussions",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/releases",
    key: "footer.releases",
    external: true,
  },
] as const;
