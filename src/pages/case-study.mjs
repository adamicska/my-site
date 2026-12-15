import { pageHero, contactSection } from "../components/sections.mjs";

export function caseStudyPage(w) {
  const meta = `
<div class="wrap" style="padding-top:26px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
  ${w.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
  ${w.link ? `<a href="${w.link}" rel="noopener" class="mono" style="font-size:12px;color:var(--accent);margin-left:auto">Visit ${new URL(w.link).hostname} ↗</a>` : ""}
</div>`;

  const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / <a href="/work/">Work</a> / ${w.short}`,
  kicker: `Case study · ${w.year}`,
  title: w.title,
  lead: w.summary,
})}
${meta}

<section>
  <div class="wrap">
    <div class="prose">
      ${w.body}
    </div>
    <div class="cta-row" style="margin-top:44px">
      <a class="btn" href="/audit/">See the audit <span class="arrow" aria-hidden="true">→</span></a>
      <a class="btn ghost" href="/contact/">Ask about your app</a>
    </div>
  </div>
</section>

${contactSection({ compact: true })}
`;

  return {
    path: `/work/${w.slug}/`,
    title: w.title,
    description: w.summary,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: w.title,
        description: w.summary,
        author: { "@type": "Person", name: "Andrew Adamicska" },
        mainEntityOfPage: `https://adamicska.dev/work/${w.slug}/`,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://adamicska.dev/" },
          { "@type": "ListItem", position: 2, name: "Work", item: "https://adamicska.dev/work/" },
          { "@type": "ListItem", position: 3, name: w.short, item: `https://adamicska.dev/work/${w.slug}/` },
        ],
      },
    ],
  };
}
