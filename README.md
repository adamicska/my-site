# adamicska.dev

Static site for Andrew Adamicska. Zero dependencies: Node builds the HTML, CSS is hand-written.

**Branch:** `site-redesign` (the old one-page site on `master` is untouched until cutover).

## Commands

```bash
node build.mjs      # build to dist/
node serve.mjs      # preview at http://localhost:4321
npm run dev         # build + preview
```

No `npm install` required.

## Structure

```
site.config.mjs        site name, URL, email, booking link, socials
build.mjs              reads pages, renders layouts, writes dist/, sitemap, robots
serve.mjs              zero-dep preview server
src/layouts/base.mjs   <head>, SEO, JSON-LD, header, footer
src/components/        sections (services, work list, process, quotes, about, contact)
src/content/work.mjs   case studies (data + HTML body)
src/pages/*.mjs        page objects { path, title, description, body, jsonLd }
src/styles/global.css  tokens + components
public/                images, OG image, favicon, robots
dist/                  build output (gitignored)
```

A page is an object:

```js
export default {
  path: "/audit/",
  title: "Production-readiness audit",
  description: "…",
  body: `<section>…</section>`,
  jsonLd: [],
};
```

A case study is an entry in `src/content/work.mjs`; `build.mjs` generates `/work/<slug>/`,
the index, the sitemap entry, the Article and Breadcrumb JSON-LD automatically.

## Why not Astro (yet)

Astro is the intended stack, but the npm registry is blocked by the machine's egress policy
(`403` on `registry.npmjs.org`). This build has the same shape — layouts, components, content
collection, generated routes, sitemap — with no packages. Porting is mechanical: the components
become `.astro` files and `src/content/work.mjs` becomes a content collection.

When npm access is available:

```bash
npm create astro@latest -- --template minimal
# port src/layouts/base.mjs → src/layouts/Base.astro
# port src/components/*.mjs → src/components/*.astro
# port src/content/work.mjs → src/content/work/*.md (schema in src/content/config.ts)
```

## TODO before launch

- [x] Portrait: the ink illustration is intentional (kept by request). Replace only if that changes.
- [x] Cal.com event wired: `https://cal.com/adamicska/30min` (site config + all CTAs).
- [x] Fonts self-hosted: Inter (variable), DejaVu Sans Mono, Liberation Serif. Instrument Serif is optional — drop the woff2 files in `public/fonts/` and add @font-face if you want it.
- [ ] Verify SPF/DKIM/DMARC for `me@adamicska.dev`; test the mailto links.
- [ ] Add analytics (Plausible or Umami) and events: booking click, checklist, email.
- [ ] Replace `public/og/default.png` with per-page OG images once the pages settle.
- [ ] Delete the legacy `index.html`, `css/`, `images/`, `bower.json` at cutover.
- [ ] Add redirects for any old URLs; keep `www` → apex.
- [ ] Run Lighthouse/axe on every page; target 0 KB JS, LCP < 1.2s, AA contrast.

## Booking and calendar

The public event is `https://cal.com/adamicska/30min`. Bookings are mirrored into the Nextcloud
**Bookings** calendar by `~/.openclaw/workspace/ops/sync_calcom_bookings.py`, which runs as the
"Cal.com booking sync" automation every 10 minutes. The Nextcloud `Cal.com` calendar is a separate
feed published to Cal.com for busy-time blocking; do not write bookings there.

## Deploy

Vercel (or any static host):

- Build command: `node build.mjs`
- Install command: none (zero dependencies)
- Output directory: `dist`
- `vercel.json` is included with those settings and `trailingSlash: true`.

The domain already points at Vercel (`76.76.21.21`). If the Vercel project is connected to this
GitHub repository, merging into `master` deploys automatically; no npm install runs because
`installCommand` is overridden. Pushing from this machine currently fails with a 403 from the
egress proxy, so the branch has to be pushed from another network or the GitHub UI.

The current production site stays on `master` until this branch is merged and the domain is
re-pointed.
