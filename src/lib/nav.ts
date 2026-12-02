import { DISCORD_INVITE } from "@/lib/utils";

export const primaryNav = [
  { href: "/docs/guides/", label: "Guides" },
  { href: "/questions/", label: "Questions" },
  { href: "/docs/languages/", label: "Languages" },
  { href: "/agents/", label: "Agents" },
  { href: "/projects/", label: "Projects" },
  { href: "/demo/", label: "Demo" },
  { href: "/community/", label: "Community" },
] as const;

export const footerLearn = [
  { href: "/docs/guides/", label: "Guides" },
  { href: "/questions/", label: "Questions" },
  { href: "/docs/algorithms/", label: "Algorithms" },
  { href: "/docs/glossary/", label: "Glossary" },
  { href: "/docs/local-tests/", label: "Local test notes" },
  { href: "/solutions/", label: "Solutions" },
  { href: "/compare/", label: "Compare" },
  { href: "/security/", label: "Security" },
  { href: "/docs/languages/", label: "Languages" },
  { href: "/install/", label: "Install" },
  { href: "/docs/user-guide/", label: "User Guide" },
] as const;

export const footerAgents = [
  { href: "/agents/", label: "Agent overview" },
  { href: "/projects/", label: "Projects" },
  { href: "/docs/AGENTS/", label: "AGENTS.md" },
  { href: "/docs/json-api/", label: "JSON API" },
] as const;

export const footerContribute = [
  {
    href: DISCORD_INVITE,
    label: "Discord",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/blob/main/CONTRIBUTING.md",
    label: "Contributing",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/issues",
    label: "Issues",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/discussions",
    label: "Discussions",
    external: true,
  },
  {
    href: "https://github.com/rgctl/rgctl/releases",
    label: "Releases",
    external: true,
  },
] as const;
