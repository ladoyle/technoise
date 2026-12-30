# TechNoise

A personal blog and portfolio site, built on [Astro](https://astro.build) as a static site
that ships zero client JavaScript by default, with one justified exception: the header's
mobile nav disclosure. Content is Markdown with typed frontmatter; the build fails rather
than publish a malformed entry.

The binding stack, layout and design-standards contract lives in [`AGENTS.md`](AGENTS.md),
which states the rules. The reasoning behind them lives in `docs/`:
[setup-guide](docs/setup-guide.md) (design plan and phase roadmap),
[testing](docs/testing.md) (harness contract and suite map),
[brand-assets](docs/brand-assets.md) (brand SVGs, the hex exception, the mascot scheme
freeze) and [infrastructure](docs/infrastructure.md) (workflows, `public/`/`archive/`, shared
styles, the `48em` hinge, dependencies).

Tokens, fonts, global CSS and logos come from
[technoise-styles](https://github.com/ladoyle/technoise-styles). Change them there, release a version,
then bump the version here.

## Current state

Blog and project routes are live: listing, post, tag archives, projects index, project
detail (`docs/setup-guide.md` Phase 3). Every page now carries a canonical URL, Open Graph
and Twitter card tags, and a JSON-LD graph; `/sitemap.xml`, `/rss.xml` and `/robots.txt` are
generated at build, and shared links render a 1200×630 OG card instead of a grey
placeholder — a shared committed card, or an optional hand-made per-entry image (`docs/setup-guide.md` Phase 4). The home page is a real front door — mascot
hero, one heading, one lede, two calls to action, latest posts and projects, an About teaser — with a
primary nav that collapses behind a labelled toggle below 768px. `/about/` is a first-person page — story, skills, contact links and a portrait — indexable and in the
sitemap, with the owner's phone number and location deliberately excluded from the page, its
structured data, and its metadata (see `AGENTS.md`'s About privacy rule). `/resume/` redirects
to it. A 404 page is live, with its own
dedicated mascot illustration distinct from the home hero's, `noindex`ed and excluded from
the sitemap since a static host can't pair it with a real 404 status.

## Running locally

```sh
npm install          # install dependencies
npm run dev          # dev server on localhost:4321
npm run build        # production build to ./dist/
npm run preview      # serve the built output
npx astro check      # type and template diagnostics
npm test             # vitest run — 16 suites, 482 tests; see docs/testing.md for the map
```

Node `>=22.23.4` is required (`.npmrc` sets `engine-strict`, so older Node fails `npm install`); `.nvmrc` pins the major line.

If a content file was deleted or renamed and a rebuild still shows it, clear Astro's content
cache: `rm -rf node_modules/.astro`. It lives there, not in `.astro/`, so a plain
`rm -rf .astro dist` will not pick up the change.

## Adding content

Drop a Markdown file into `src/content/blog/` or `src/content/projects/` and it produces a
live page, a listing entry, and (for posts) a tag archive — no other edits. The schema in
`src/content.config.ts` enforces the frontmatter shape at build time; a bad entry fails the
build with the field and the reason.

**Blog post** (`src/content/blog/<slug>.md`):

```yaml
---
title: string, 1–48 characters
description: string, 1–155 characters
pubDate: 2026-01-01
updatedDate: 2026-01-15 # optional, must not be earlier than pubDate
tags: [design-systems, astro] # 1–3 tags, lowercase-hyphenated, ≤24 characters each
ogImage: # optional, hand-made card for link previews
  src: ../../assets/og/<file>.webp # ≥1200×630, ratio 1.6–2.1, EXIF-free
  alt: string, 1–420 characters
cover: # optional, listing-card art for /blog/ only
  src: ../../assets/covers/<file>.webp # ≥1440×720, ratio 1.4–2.1, EXIF-free
  alt: string, ≤200 characters # optional, defaults to decorative
draft: false # optional, defaults to false
---
```

**Project** (`src/content/projects/<slug>.md`):

```yaml
---
title: string, 1–48 characters
description: string, 1–155 characters
stack: [Astro, TypeScript] # 1–6 entries
status: in-progress | shipped | archived # defaults to in-progress
startDate: 2026-01-01
demoUrl: https://example.com # optional
repoUrl: https://example.com # optional
ogImage: # optional, same shape as a post's
draft: false # optional, defaults to false
---
```

Rules worth knowing before writing:

- Content files sit directly in `src/content/blog/` or `src/content/projects/`, never in a
  subdirectory. A filename becomes one URL segment, so `blog/2026/a-post.md` has nowhere to
  live; the build fails naming the file.
- A post's filename becomes its URL slug and may not be a bare number — it collides with the
  `/blog/<n>/` pagination routes and fails the build.
- `draft: true` hides an entry from production builds only; `astro dev` still shows it.
- Markdown renders raw HTML as-is, so a content file is as privileged as a component. Only
  repo-authored, reviewed Markdown goes in `src/content/`.

See [`AGENTS.md`](AGENTS.md) for the full content-authoring contract.

## Deploying

GitHub Pages, via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), on every
push to `master`. No manual build step — the workflow installs, builds, and publishes.

Only a root deploy is supported: `site` in `astro.config.mjs` must be an origin with no
path, and Astro's `base` must stay unset or `/`. The build fails explicitly if either is
set to a project subpath — see `AGENTS.md`'s "Page SEO" section.
