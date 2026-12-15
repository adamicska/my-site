import { site } from "../../site.config.mjs";

const esc = (s = "") =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const isActive = (path, href) => {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href);
};

function header(path) {
  return `
<header class="site">
  <div class="wrap nav">
    <a class="brand" href="/" aria-label="${esc(site.name)} — home">
      <span class="mark" aria-hidden="true">AA</span>
      <span>${esc(site.name)}</span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      <a href="/work/" ${isActive(path, "/work/") ? 'aria-current="page"' : ""}>Work</a>
      <a href="/services/" ${isActive(path, "/services/") ? 'aria-current="page"' : ""}>Services</a>
      <a href="/about/" ${isActive(path, "/about/") ? 'aria-current="page"' : ""}>About</a>
      <a href="/contact/" ${isActive(path, "/contact/") ? 'aria-current="page"' : ""}>Contact</a>
    </nav>
    <a class="btn small nav-cta" href="${site.booking}">
      <span class="long">Book a diagnostic</span><span class="short">Book</span>
      <span class="arrow" aria-hidden="true">↗</span>
    </a>
  </div>
</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `
<footer>
  <div class="wrap foot">
    <span>© ${year} ${esc(site.name)}</span>
    <span>
      <a href="${site.github}" rel="noopener">GitHub</a> ·
      <a href="${site.linkedin}" rel="noopener">LinkedIn</a> ·
      <a href="mailto:${site.email}">Email</a>
    </span>
    <span>No trackers · static HTML</span>
  </div>
</footer>`;
}

export function base({
  path = "/",
  title,
  description = site.description,
  body = "",
  jsonLd = [],
  ogImage = "/og/default.png",
  bodyClass = "",
}) {
  const isHome = path === "/";
  const fullTitle = isHome
    ? `${site.name} — Web and mobile products, production-ready`
    : `${title} — ${site.name}`;
  const canonical = new URL(path, site.url).href;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: "Full-stack product engineer",
    sameAs: [site.linkedin, site.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Punta del Este",
      addressCountry: "UY",
    },
  };

  const blocks = [person, ...jsonLd]
    .map(
      (block) =>
        `<script type="application/ld+json">${JSON.stringify(block)}</script>`
    )
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#F7F4EE">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${new URL(ogImage, site.url).href}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/images/favicon.png" type="image/png">
  <link rel="preload" href="/fonts/Inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/InstrumentSerif-Regular.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="/styles/global.css">
  <!-- Vercel Web Analytics: cookieless, no tracking of individuals. -->
  <script defer src="/_vercel/insights/script.js"></script>
  ${blocks}
</head>
<body class="${esc(bodyClass)}">
  <a class="skip" href="#main">Skip to content</a>
  ${header(path)}
  <main id="main">
${body}
  </main>
  ${footer()}
</body>
</html>`;
}

export { esc };
