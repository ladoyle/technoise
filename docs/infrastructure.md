# Infrastructure, workflows, and layout rationale

The "why" behind the repo-layout and run-configuration rules AGENTS.md states in one line
each.

## Why `archive/` exists

`public/` does not mean "kept" — it means "deployed": anything under it is copied verbatim
into `dist/` and published at a guessable URL on the canonical origin.

`archive/brand-pre-svg-migration/` (Issue #32) holds the four pre-SVG-migration brand PNGs,
kept because `docs/setup-guide.md`'s asset-prep table still names them as source material
for exports (`icon-192`, `icon-512`, `apple-touch-icon`, social profile images) that have
not been made yet.

A file that must stay in the repo but must never be served belongs outside `public/` —
`archive/` is that place, the same way `src/assets/` is the place for a file that must be
served but only after `astro:assets` processes it.

`tests/brand-assets.test.ts` carries the standing guard: **`public/` may hold no file that
`src/` references nowhere.** It enumerates `public/` recursively, so a file dropped in later
inherits the rule instead of escaping it — this is what caught the four orphaned PNGs. It has
no exemptions. It ignores `technoise-styles/…` import specifiers, so importing a package file
cannot mask a stray copy of it in `public/`.

**Don't add a `public/CNAME` file.** It's a natural instinct for a GitHub Pages custom
domain, but `.github/workflows/deploy.yml` publishes through `actions/deploy-pages`, which
does not read (or write) a `CNAME` file from the artifact — that's only the legacy "Deploy
from a branch" flow's mechanism. This repo's custom domain lives entirely in repo Settings →
Pages, already configured there. A committed `CNAME` would be inert, would duplicate `site`
from `astro.config.mjs` with nothing keeping the two in sync, and would need its own carve-out
in the orphan-file guard above for no functional benefit.

## `.github/workflows/deploy.yml` — two binding conventions

Both born from Issue #14: a `pages: write` + `id-token: write` grant sitting at workflow
level, readable by every job including one running third-party code.

1. **Permission grants live on jobs, not on the workflow.** The workflow-level block is
   `permissions: {}`; a job inherits nothing and must declare its own scopes, or it runs
   with no access at all. `build`, which runs third-party code, holds only `contents: read`.
   `pages: write` and `id-token: write` live on `deploy` alone, which runs no third-party
   action.
2. **Every action is pinned to a full commit SHA, with its version in a trailing comment**
   (`withastro/action@<40-char sha> # v6.1.4`), never to a mutable tag. First-party
   `actions/*` refs are included. Bumping one means re-resolving with `git ls-remote` and
   updating the SHA and the comment together, and checking the new SHA runs on `node24`.

`tests/workflow-permissions.test.ts` is what makes both binding — the rule holds because a
test goes red, not because a reviewer remembers. It parses every file under
`.github/workflows/`, so a workflow added later inherits the rule instead of quietly
escaping it. `ci.yml` (Issue #21) was the first workflow added after this rule existed, and
it inherits it without a carve-out.

## CI reports; it does not yet gate

`.github/workflows/ci.yml` runs `npm ci`, `npx astro check` and `npm test` on every pull
request and every push to `master`. That makes CI *report* a failure, not *gate* the merge,
until the repo owner marks `verify` (the job `ci.yml` defines) as a required status check:
Settings → Branches → branch protection rule for `master` → Require status checks to pass
before merging → select `verify`.

That is a GitHub repo setting, not something in this repository, so no agent can make it.
Until it is made, a red `verify` still permits a human to merge past it.

## Why `sharp` is a declared devDependency

It has two consumers: Astro's default `astro:assets` image service (the `<Picture>` calls in
`index.astro` and `404.astro`), and `tests/brand-assets.test.ts`, which imports it directly
to rasterise the brand SVGs for the Issue #22 ink-floor guard.

Before Issue #31 it was only present as astro's *optional* transitive, so an Astro release
inside astro 7.x that changed image service would have dropped it and taken the whole
brand-asset suite down as a vitest *collection* error — a broken-harness message, not a
brand regression.

Its range tracks astro's own `optionalDependencies.sharp` so the build and the test resolve
one copy. Bump the two together, and don't tidy the declaration back out.
`tests/dependency-contract.test.ts` makes the range-matching rule binding and asserts the
lockfile holds exactly one `sharp`, not one marked `optional: true`.

## Install-time policy: `.npmrc`

`.npmrc` holds exactly three lines, and no registry or auth line:

- `engine-strict=true` makes the `engines.node` floor (`>=22.23.4`, equal to astro 7.4.14's own
  floor) fail `npm install` / `npm ci` with `EBADENGINE` rather than warn.
  `tests/dependency-contract.test.ts` compares the floor against astro's.
- `strict-allow-scripts=true` makes an install script with no `allowScripts` verdict an error
  (`ESTRICTALLOWSCRIPTS`). `package.json` `allowScripts` is `{ "fsevents": false }` and
  nothing else: fsevents is the only package with an install script, and its prebuilt
  binary makes the script unnecessary. A new dependency with an install script must be
  decided there explicitly.
- `allow-git=root` allows the git dependencies this `package.json` declares, and no transitive
  ones. Without it npm 12 refuses to install `technoise-styles` (`EALLOWGIT`).

## Shared styles: technoise-styles

Tokens, fonts, global CSS, logos and `brandMark()` come from
[technoise-styles](https://github.com/ladoyle/technoise-styles), so this site and
[TechNoise Tools](https://github.com/ladoyle/technoise-tools) share one source. Layouts,
components, `prose.css`, favicons and OG cards stay here.

`package.json` pins a released version, such as `v1.0.0`. A change to a shared style reaches this site only
through a reviewed bump:

1. Change it in technoise-styles, raise its `version`, and merge. That repo then tags
   `v<version>` and lists it on its
   [releases page](https://github.com/ladoyle/technoise-styles/releases).
2. Here, use the `safe-install` skill to run `npx npm@11 uninstall technoise-styles`, then
   `npx npm@11 install github:ladoyle/technoise-styles#v<version>`, and open a PR. Remove it
   first: with `allow-git=root`, npm refuses to move an installed git package to another tag
   (`EALLOWGIT`).

- **The repo must stay public.** CI and the Pages deploy run `npm ci` with no credentials.
- **The lockfile holds the commit**, not the tag. npm skips the integrity check for git
  dependencies (and warns), so that commit is what fixes the contents. A `git+ssh` URL there
  is normal and installs without SSH.
- `tests/dependency-contract.test.ts` rejects a branch name or a missing ref. It does not
  check the repo owner, so read that line in a `package.json` diff.
- The hostname guard in `tests/seo-helpers.test.ts` walks `src/` only, not the package.

## The `48em` hinge, and why it lives in several places

`48em` is the site's one responsive hinge, reused deliberately rather than adding a second
breakpoint to reason about. It carries five responsibilities:

1. `Header.astro`'s nav collapse.
2. `Footer.astro`'s inner grid — a two-row `1fr auto` at and above the hinge (brand and the
   nav run share row one, the colophon spans row two; not three columns); below it, a
   single-column grid.
3. `Footer.astro`'s nav axis — a stacked column of full-width, block-display links below the
   hinge; one horizontal `flex-direction: row` run with `inline-block` links above it. The
   inversion exists because the three-column layout could not hold a horizontal five-link
   run plus the colophon at 768px without both wrapping badly.
4. Each component's own brand-logo swap.
5. `PostCard.astro`'s boxed variant, which widens its padding from 16px to 24px, and
   `ListingLayout.astro`'s gap between boxed cards.

The two components no longer implement (4) the same way. `Footer.astro` still swaps its
lockup via a `<picture><source media="(min-width: 48em)">` HTML attribute. `Header.astro`
inlines both lockups and swaps them with a `@media (min-width: 48em)` CSS block over its
`[data-mark="stacked"]`/`[data-mark="wide"]` elements.

So changing the breakpoint value means editing every `48em` site: the `@media` rules in
`Header.astro`, `Footer.astro`, `PostCard.astro` and `ListingLayout.astro`, and in the package's
`tokens.css` (so it needs a technoise-styles release too); the
`media` attribute on the footer's `<picture><source>`; and the `48em` in PostCard's cover
`sizes` string (`(min-width: 48em) 672px, calc(100vw - 80px)`) and in ProjectCard's
(`(min-width: 1196px) 486px, (min-width: 48em) calc(50vw - 112px), calc(100vw - 96px)`), which must
track the card's real inner width or the browser fetches the wrong derivative. The `1196px` there
is where the projects column reaches 1100px; it selects an image, not a layout. `tests/brand-assets.test.ts`
pins the footer's `<source media>` value; there is no equivalent pin for the other values today.

## Route-scoped stylesheets

No route-scoped stylesheet exists today (`print.css` went with the `/resume/` page). The rule in
`AGENTS.md` still holds for the next one: the page that needs it imports it.

A print stylesheet needs no token reset: `tokens.css` scopes both dark-scheme blocks to
`@media screen`, so a reader whose OS is dark already gets the light tokens under
`@media print` without anything print-side asking for them.

A reset would have been inert even before that scoping existed to rely on — media queries
add no specificity, so a bare `@media print { :root { … } }` loses to
`:root:not([data-theme="light"])` regardless of which stylesheet a bundler emits last.

Keep any future dark-scheme rule scoped to `@media screen`. `tests/build-output.test.ts`'s
"the dark scheme stays off the printed page" suite enforces this by scanning every shipped
CSS rule, not just by convention.

## The About hero's edge fade

`about.astro` fades the hero art's left and bottom edges with `mask-image`. A mask uses only
the stops' alpha, so no colour is painted and the no-gradients rule holds. It only ever reveals
more plain `--surface`, so it cannot lower text contrast.

## The one JS island

Astro emits zero client JS by default. Every page ships one exception: the header's mobile
nav disclosure (`html.js` class hook in `BaseLayout`, plus `Header`'s own bundled module).

It exists because `aria-expanded`/`aria-controls`, Escape-to-close and click-outside cannot
be built in HTML and CSS alone. Without JS the nav degrades to the full link list, stacked —
no broken affordance.

See AGENTS.md's accessibility floors for the standard that justifies an island, and
`Header.astro` for the only one that currently meets it.

## Shiki

`astro.config.mjs` gives Shiki a custom theme whose colours are not hex but token names —
`var(--code-keyword)`, `var(--code-literal)`, `var(--code-comment)`, plus `var(--text)` for
everything else. Its transformer turns each span's inline colour into a `tok-keyword`,
`tok-literal` or `tok-comment` class and deletes the `style`, so the markup carries no inline
colour and `prose.css` maps each class to its token (keyword bold, comment italic). The
`--code-*` values live in `tokens.css`, in `:root` and both dark blocks, so highlighting
swaps scheme and falls back to light in print like every other token. The `pre` hook keeps
the `tabindex="0"` Astro puts on the block (required for a scrolling region to be
keyboard-reachable).

The theme is written inline rather than built with shiki's `createCssVariablesTheme`:
`shiki` is a transitive dependency, not a declared one. Don't switch to a stock theme or
`markdown.syntaxHighlight: false` without accounting for the transformer — a stock theme
brings raw hex, and turning highlighting off drops the tabindex. `palette-tokens.test.ts`
pins each `--code-*` at 4.5:1 on `--surface-sunken`; `build-output.test.ts` pins the
class-only markup.

## Covers

A blog post or project may set `cover: { src, alt? }`. It is listing-card art and
is kept apart from `ogImage` on purpose: a cover is cropped 16:9 for the card, an OG card is
1200x630, and `discovery-output` allows an `ogImage` source exactly one shipped derivative.

The source sits in `src/assets/covers/`, never `public/`, and must be EXIF/GPS-free (the
`nav-contract` scan walks `src/assets`). `PostCard` renders it as a `<Picture>` with
`fallbackFormat="webp"`, so only avif and webp derivatives ship, no PNG and no original. The
size rule (at least 1440x720, ratio 1.4-2.1) and the local-file rule run as each page renders,
in `assertCover` in `src/lib/cover.ts`, for the same reason as the OG rule below. `alt` is
optional, at most 200 characters, and defaults to `""` because the card's heading sits beside
the image.

Covers show inside `PostCard`'s `boxed` variant, used on `/blog/`, the tag archives and the
home page's posts (every card there is boxed, cover or not, so the list stays uniform), and in
`ProjectCard` on `/projects/` and the home teaser. Only the first card's image loads eager.
`ListingLayout`'s gap rule assumes every slotted card is boxed; `discovery-output` pins that
both callers pass `boxed`. The cover contract is pinned in `content-schema`, `content-helpers`
and `discovery-output`.

## Per-entry OG images

A post or project may set `ogImage: { src, alt }`. The source sits in `src/assets/og/`, so
`astro:assets` processes it; it is never in `public/`, and must be EXIF/GPS-free (the
`nav-contract` EXIF scan walks `src/assets` recursively). The page emits a generated
1200×630 JPEG, and `discovery-output` asserts the source itself is never emitted into `dist/`.

The size rule (at least 1200×630, ratio 1.6–2.1) is checked as each page renders, by
`assertOgImageSize` in `src/lib/seo.ts` called from `entryOgImage` in `src/lib/og-image.ts`,
not in the schema. Under the `glob()` loader Astro 7's `image()` hands the schema no
dimensions, so a schema `refine` cannot see them. The build still fails and names the entry,
including for a remote-URL `src`, which `image()` passes through as a dimensionless string.
`getPublishedPosts`/`getPublishedProjects` feed every published entry through that path; a
draft is checked once it is published. `seo.ts` imports nothing from `astro:assets`.
