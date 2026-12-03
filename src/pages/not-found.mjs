import { pageHero, contactSection } from "../components/sections.mjs";

const body = `
${pageHero({
  kicker: "404",
  title: "That page isn’t here.",
  lead: "The link is wrong, or the page moved. The work and the audit are still where you left them.",
})}

<section class="tight">
  <div class="wrap">
    <div class="cta-row">
      <a class="btn" href="/">Home</a>
      <a class="btn ghost" href="/work/">Work</a>
      <a class="btn ghost" href="/audit/">Audit</a>
    </div>
  </div>
</section>

${contactSection({ compact: true })}
`;

export default {
  path: "/404/",
  file: "404.html",
  title: "Page not found",
  description: "That page is not here.",
  body,
};
