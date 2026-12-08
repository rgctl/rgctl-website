# Contributing to rgctl.io

Thanks for improving the rgctl website. This repository is the marketing site, documentation hub, and coding-agent video pipeline.

## Start here

| Task | Guide |
| :--- | :--- |
| Set up and run the site | [README.md](README.md) |
| Agent/video reproduction | [AGENTS.md](AGENTS.md) |
| **Add a website language** | [i18_new_language.md](i18_new_language.md) |
| Add or edit a feature guide | [README.md § Editing guides](README.md#editing-guides) |
| Website i18n architecture | [src/i18n/README.md](src/i18n/README.md) |

## Local setup

```bash
pnpm install
pnpm dev
```

The product repository is normally a sibling checkout at `../rgctl` or `../rbuilder`. Override it with `RGCTL_REPO`.

## Before opening a PR

```bash
pnpm check:i18n
pnpm check:commit-policy
pnpm lint
pnpm build
```

For video or guide changes, also run:

```bash
pnpm check:agent-videos
```

## Content rules

- Feature guides live in `docs/guides/` and are published under `/docs/guides/`.
- Product reference docs are copied at build time. Do not edit generated `content/docs/`.
- Design docs live in the product repository and are copied into the site.
- Demo media is built into `public/media/`; English masters stay in `docs/videos/`.
- Do not add customer logos, testimonials, invented case studies, or benchmark claims.
- Prefer “observed on our test machine” or “observed locally” over “benchmark”.

## Internationalization

The site uses **next-intl** with English as the only published locale. English URLs stay unprefixed.

**To add a language, follow [i18_new_language.md](i18_new_language.md) step by step.** That guide covers the locale registry, message catalog, request config, route shells, localized docs, media/captions, SEO, and validation.

Do not add a locale by only translating `messages/en.json`. A locale is published only when its UI, pages, docs, and assets are complete and reviewed.

## Commit policy

Every PR is checked for:

- **DCO sign-off** on every non-merge commit
- **No AI-agent attribution trailers** (agent co-author lines, generated-with banners, agent emails)

Sign every commit:

```bash
git commit -s -m "your message"
```

The sign-off must be:

```text
Signed-off-by: Your Name <you@example.com>
```

Do not add `Co-Authored-By: Claude`, `Generated with …`, or similar tool attribution. The CI job mirrors the product repository's commit policy:

```bash
pnpm check:commit-policy
```

## Pull requests

- Keep the change focused.
- Include the commands you ran.
- Update the relevant guide or design doc when behavior changes.
- Do not commit credentials, `.env.*` files, recordings under `.work/`, or generated public media.
