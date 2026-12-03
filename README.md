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

- [ ] Real headshot in `public/images/portrait.png` (the current file is the ink illustration).
- [ ] Cal.com event for the diagnostic; set `booking` in `site.config.mjs` and the contact page.
- [ ] Self-host Inter / Instrument Serif / IBM Plex Mono (current CSS falls back to system fonts).
- [ ] Verify SPF/DKIM/DMARC for `me@adamicska.dev`; test the mailto links.
- [ ] Add analytics (Plausible or Umami) and events: booking click, checklist, email.
- [ ] Replace `public/og/default.png` with per-page OG images once the pages settle.
- [ ] Delete the legacy `index.html`, `css/`, `images/`, `bower.json` at cutover.
- [ ] Add redirects for any old URLs; keep `www` → apex.
- [ ] Run Lighthouse/axe on every page; target 0 KB JS, LCP < 1.2s, AA contrast.

## Deploy

Vercel (or any static host):

- Build command: `node build.mjs`
- Output directory: `dist`
- `vercel.json` is included with those settings and `trailingSlash: true`.

The current production site stays on `master` until this branch is merged and the domain is
re-pointed.
