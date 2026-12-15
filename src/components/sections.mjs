import { site } from "../../site.config.mjs";

export const services = [
  {
    num: "01 — DIAGNOSE",
    title: "Audit before launch",
    text: "You have users, payments or a diligence call coming, and no independent review. I map the codebase, test the authorization and RLS, and give you a risk register with a rescue-or-rebuild call.",
    price: "<b>From $1,500</b> · 3–4 days",
    href: "/audit/",
  },
  {
    num: "02 — FIX",
    title: "Harden what is fragile",
    text: "The app works until it doesn't: silent permission failures, double bookings, webhooks without idempotency. I fix the critical paths and leave tests that prove they stay fixed.",
    price: "<b>From $6,000</b> · 2–3 weeks",
    href: "/services/#harden",
  },
  {
    num: "03 — BUILD",
    title: "Ship the next version",
    text: "A senior engineer inside your team for a release, a migration, or a fractional cadence — React/Next.js, React Native, Node/TypeScript and Postgres.",
    price: "<b>$95–125/h</b> · monthly retainers",
    href: "/services/#ship",
  },
];

export function servicesSection() {
  return `
<section id="services">
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Services</div>
        <h2 class="serif">Three ways I help.</h2>
      </div>
      <p>Most engagements start with a diagnosis, not a build. You get a decision and a plan before you commit to weeks of work.</p>
    </div>
    <div class="services">
      ${services
        .map(
          (s) => `
      <a class="service" href="${s.href}">
        <div class="num">${s.num}</div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        <div class="price">${s.price}</div>
      </a>`
        )
        .join("")}
    </div>
  </div>
</section>`;
}

export function workList(items, { heading = true } = {}) {
  return `
${heading ? `<div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Selected work</div>
        <h2 class="serif">Problems, not portfolios.</h2>
      </div>
      <p>Four products where the interesting part was not the feature list.</p>
    </div>` : ""}
<div class="work">
  ${items
    .map(
      (w) => `
  <a class="work-item" href="/work/${w.slug}/">
    <div class="year">${w.year}</div>
    <div>
      <h3 class="serif">${w.title}</h3>
      <p>${w.summary}</p>
      <div class="tags">${w.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    </div>
    <div class="go" aria-hidden="true">↗</div>
  </a>`
    )
    .join("")}
</div>
<p class="mono" style="margin-top:20px"><a href="/work/">All four case files <span aria-hidden="true">→</span></a></p>`;
}

export function workSection(items) {
  return `
<section id="work">
  <div class="wrap">
    ${workList(items)}
  </div>
</section>`;
}

export function processSection() {
  const steps = [
    ["01", "Diagnose", "A 20-minute call, then a short read of the code and the data model. You get the three highest-risk findings even if we never work together."],
    ["02", "Plan", "A written plan with scope, price and the one metric that matters. No hourly estimate theatre."],
    ["03", "Ship", "Small verified changes, staging before production, and a demo at the end of each slice."],
    ["04", "Hand over", "Tests, ADRs and a runbook. The next developer should be able to move without calling me."],
  ];
  return `
<section>
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">How I work</div>
        <h2 class="serif">Small slices, visible evidence.</h2>
      </div>
      <p>No black-box sprints. You see the finding, the fix and the test that proves it.</p>
    </div>
    <div class="steps">
      ${steps
        .map(
          ([n, t, d]) => `
      <div class="step">
        <div class="n">${n}</div>
        <h3>${t}</h3>
        <p>${d}</p>
      </div>`
        )
        .join("")}
    </div>
  </div>
</section>`;
}

export function quotesSection() {
  return `
<section>
  <div class="wrap quotes">
    <blockquote>
      <p>“He consistently scored higher than his peers each sprint.”</p>
      <cite>Engineering lead · 2-year engagement</cite>
    </blockquote>
    <blockquote>
      <p>“A great code writer… the consummate professional. I would not hesitate to hire him again.”</p>
      <cite>Product and engineering lead · long-term collaboration</cite>
    </blockquote>
  </div>
</section>`;
}

export function contactSection({ compact = false } = {}) {
  return `
<section id="contact" class="contact">
  <div class="wrap contact-grid">
    <div>
      <div class="label" style="color:#8d93a0;margin-bottom:14px">Contact</div>
      <h2 class="serif">${compact ? "Send me the shape of it." : "Your app works. That is not the same as ready."}</h2>
      <p style="margin:22px 0 30px">${compact ? "Stack, team size, what hurts. I'll tell you honestly whether I'm the right fit and what I'd do first." : "Stack, launch date, and the part that worries you. I'll tell you whether an audit is worth it before you pay for one."}</p>
      <div class="cta-row">
        <a class="btn light" href="${site.booking}">Book a 20-minute diagnostic <span class="arrow" aria-hidden="true">→</span></a>
        <a class="btn ghost" style="border-color:rgba(255,255,255,.35);color:var(--paper)" href="mailto:${site.email}">${site.email}</a>
      </div>
    </div>
    <div class="contact-meta">
      <div>Response time — under 24h, GMT-3</div>
      <div><a href="${site.linkedin}" rel="noopener">linkedin.com/in/adamicska-dev</a></div>
      <div><a href="${site.github}" rel="noopener">github.com/adamicska</a></div>
      <div>Remote · Uruguay</div>
    </div>
  </div>
</section>`;
}

export function pageHero({ kicker, title, lead, crumbs = "" }) {
  return `
<div class="page-hero">
  <div class="wrap">
    ${crumbs ? `<div class="crumbs">${crumbs}</div>` : ""}
    ${kicker ? `<div class="kicker">${kicker}</div>` : ""}
    <h1 class="serif">${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>
</div>`;
}

export function aboutSection({ heading = "The invisible parts are the job." } = {}) {
  return `
<section id="about">
  <div class="wrap about">
    <div class="portrait">
      <img src="/images/portrait.png" alt="Ink illustration of Andrew Adamicska" width="529" height="474">
      <div class="cap">Illustration — Andrew Adamicska, Punta del Este</div>
    </div>
    <div>
      <div class="label" style="margin-bottom:14px">About</div>
      <h2 class="serif" style="margin-bottom:22px">${heading}</h2>
      <p>I've spent ten years building the parts of products that are invisible when they work: the permission model, the booking transaction, the release pipeline, the query that has to stay fast at 100,000 rows.</p>
      <p>I founded YellowBall, a social marketplace for sports clubs, and spent two years as a senior engineer on Security Journey's enterprise platform. Before that I led the frontend at BugZero. I work with US and European teams from Uruguay, in English and Spanish.</p>
      <p>When something breaks, I read the logs before I have an opinion. When something works, I write down why.</p>
      <div class="stack">
        <span>TypeScript</span><span>React</span><span>Next.js</span><span>React Native</span><span>Expo</span><span>Node.js</span><span>Supabase</span><span>PostgreSQL</span><span>RLS</span><span>AWS</span><span>Playwright</span><span>Maestro</span>
      </div>
    </div>
  </div>
</section>`;
}
