import { pageHero, contactSection, aboutSection } from "../components/sections.mjs";

const timeline = [
  ["2024 — now", "YellowBall", "Founder & Full-Stack Engineer", "Social platform and marketplace for sports clubs. Next.js web, Expo mobile, Supabase/Postgres, realtime, payments."],
  ["2024 — 2026", "Security Journey", "Senior Software Engineer", "Enterprise security-awareness platform. Admin application, native app, SSO and accessibility gates. 2-year contract."],
  ["2022 — 2024", "BugZero (FindBugZero)", "Frontend Lead & Full-Stack Engineer", "IT-resilience product. One of three engineers; owned the marketing site, Open Defect Database and client-facing app."],
  ["2017 — 2022", "Every Market Media", "Senior Front-End Developer", "Customer-facing web applications, performance work and legacy refactors."],
];

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / About`,
  kicker: "About",
  title: "The invisible parts are the job.",
  lead: "Ten years of building the permission model, the booking transaction, the release pipeline and the query that has to stay fast at 100,000 rows.",
})}

${aboutSection({ heading: "I read the logs before I have an opinion." })}

<section>
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Experience</div>
        <h2 class="serif">Ten years, four products.</h2>
      </div>
      <p>Founder, lead, contractor. The common thread is owning the parts nobody notices until they fail.</p>
    </div>
    <div class="work">
      ${timeline
        .map(
          ([year, company, role, text]) => `
      <div class="work-item">
        <div class="year">${year}</div>
        <div>
          <h3 class="serif" style="font-size:26px">${company}</h3>
          <p style="margin-bottom:6px"><strong>${role}</strong></p>
          <p>${text}</p>
        </div>
        <div></div>
      </div>`
        )
        .join("")}
    </div>
    <p class="note" style="margin-top:24px">Earlier independent and agency work from 2013. Native English and Spanish; based in Uruguay (GMT-3).</p>
  </div>
</section>

<section>
  <div class="wrap split">
    <div>
      <div class="label" style="margin-bottom:14px">How I work</div>
      <h2 class="serif" style="margin-bottom:20px">Small slices, visible evidence.</h2>
    </div>
    <div class="prose">
      <p>I work in short, verifiable increments. Every change is staged before production, every claim has a command or a log behind it, and every engagement ends with documentation the next developer can use.</p>
      <p>I would rather tell you that you do not need the work than sell you a sprint you cannot use. That is not altruism; it is how a practice survives past the first project.</p>
      <p>Clients have described me as consistent, conscientious and easy to work with. I take that as a description of process, not personality.</p>
    </div>
  </div>
</section>

${contactSection({ compact: true })}
`;

export default {
  path: "/about/",
  title: "About — ten years of production systems",
  description:
    "Full-stack product engineer in Uruguay. Founder of YellowBall, two years on Security Journey's enterprise platform, frontend lead at BugZero.",
  body,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Andrew Adamicska",
      mainEntity: { "@type": "Person", name: "Andrew Adamicska", url: "https://adamicska.dev" },
    },
  ],
};
