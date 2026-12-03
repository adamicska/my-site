import { pageHero, contactSection } from "../components/sections.mjs";
import { work } from "../content/work.mjs";

const cards = work
  .map(
    (w) => `
  <a class="card" href="/work/${w.slug}/">
    <div class="year">${w.year}</div>
    <h2 class="serif">${w.title}</h2>
    <p>${w.summary}</p>
    <div class="tags">${w.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
  </a>`
  )
  .join("");

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / Work`,
  kicker: "Case files",
  title: "Problems, not portfolios.",
  lead: "Four products where the interesting part was not the feature list. Each one is a specific failure, the fix, and what it means for the next product.",
})}

<section>
  <div class="wrap">
    <div class="cards">${cards}</div>
  </div>
</section>

${contactSection({ compact: true })}
`;

export default {
  path: "/work/",
  title: "Work — case studies",
  description:
    "Case studies from YellowBall, Security Journey, BugZero and a multi-tenant auction platform: security, reliability and architecture work.",
  body,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Work — Andrew Adamicska",
      hasPart: work.map((w) => ({
        "@type": "Article",
        headline: w.title,
        url: `https://adamicska.dev/work/${w.slug}/`,
      })),
    },
  ],
};
