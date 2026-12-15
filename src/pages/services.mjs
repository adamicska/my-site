import { pageHero, processSection, contactSection } from "../components/sections.mjs";

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / Services`,
  kicker: "Engagements",
  title: "Three ways I help, priced before we start.",
  lead: "Most work begins with a diagnosis. You get a decision and a plan before you commit to weeks of engineering.",
})}

<section>
  <div class="wrap">
    <div class="services">
      <div class="service" id="audit">
        <div class="num">01 — DIAGNOSE</div>
        <h3>Audit before launch</h3>
        <p>You have users, payments or a diligence call coming, and no independent review. I map the codebase, test authorization and RLS, and give you a risk register with a rescue-or-rebuild call.</p>
        <div class="price"><b>From $1,500</b> · 3–4 days · <a href="/audit/" style="text-decoration:underline">details</a></div>
        <p class="mono" style="font-size:13px;margin-top:10px">What tenancy looks like when it is built right: <a href="/work/yellowball/">YellowBall</a></p>
      </div>
      <div class="service" id="harden">
        <div class="num">02 — FIX</div>
        <h3>Harden what is fragile</h3>
        <p>The app works until it doesn’t: silent permission failures, double bookings, webhooks without idempotency. I fix the critical paths and leave tests that prove they stay fixed.</p>
        <div class="price"><b>From $6,000</b> · 2–3 weeks</div>
        <p class="mono" style="font-size:13px;margin-top:10px">The double-booking problem, solved in the schema: <a href="/work/auction-platform/">Auction platform</a></p>
      </div>
      <div class="service" id="ship">
        <div class="num">03 — BUILD</div>
        <h3>Ship the next version</h3>
        <p>A senior engineer inside your team for a release, a migration, or a fractional cadence — React/Next.js, React Native, Node/TypeScript and Postgres.</p>
        <div class="price"><b>$95–125/h</b> · monthly retainers</div>
        <p class="mono" style="font-size:13px;margin-top:10px">Two years inside an enterprise product: <a href="/work/security-journey/">Security Journey</a></p>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap split">
    <div>
      <div class="label" style="margin-bottom:14px">What a sprint includes</div>
      <h2 class="serif" style="margin-bottom:20px">Fixes, tests, and the reason written down.</h2>
      <div class="prose">
        <ul>
          <li><strong>Critical and High findings fixed</strong> — authorization, tenancy, secrets, payments — with the change explained in a short ADR.</li>
          <li><strong>Tests on the paths that broke</strong>, so the same bug does not return next release.</li>
          <li><strong>CI gates</strong> for the checks that matter: types, tests, secrets, dependency audit.</li>
          <li><strong>Runbook</strong> for deploy, rollback, backups and the incident you hope not to have.</li>
          <li><strong>Handover call</strong> with your team, not just a pull request.</li>
        </ul>
      </div>
    </div>
    <div>
      <div class="label" style="margin-bottom:14px">What it does not include</div>
      <h2 class="serif" style="margin-bottom:20px">The honest boundaries.</h2>
      <div class="prose">
        <ul>
          <li>A formal penetration test or compliance certification.</li>
          <li>A rewrite disguised as a sprint. If the architecture is the problem, I will say so and scope a rebuild separately.</li>
          <li>24/7 on-call. The care plan includes a business-hours window, not a pager.</li>
          <li>Work without written authorization to test the app.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

${processSection()}

<section>
  <div class="wrap" style="max-width:900px">
    <div class="label" style="margin-bottom:14px">FAQ</div>
    <h2 class="serif" style="margin-bottom:8px">Commercial questions.</h2>
    <div class="faq">
      <details><summary>How do you price?</summary><p>Fixed fee for audits and sprints, hourly for implementation, monthly for care plans. No estimates that turn into invoices; if scope changes, we agree a change order first.</p></details>
      <details><summary>What are the payment terms?</summary><p>50% upfront, 50% on delivery for fixed engagements. Monthly in advance for retainers. Bank transfer or the payment method on the invoice.</p></details>
      <details><summary>Do you work with agencies?</summary><p>Yes, white-label. The report goes out under your brand, I join the client call or stay behind the curtain, and your client stays yours.</p></details>
      <details><summary>What timezone do you work in?</summary><p>GMT-3, which overlaps US East in the morning and Europe in the afternoon. Async by default, with a weekly call.</p></details>
    </div>
  </div>
</section>

${contactSection({ compact: true })}
`;

export default {
  path: "/services/",
  title: "Services — audits, hardening sprints and senior engineering",
  description:
    "Fixed-fee production-readiness audits, hardening sprints and senior React/Next.js/React Native engineering. Prices and scope before work starts.",
  body,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Software audit, hardening and senior engineering",
      provider: { "@type": "Person", name: "Andrew Adamicska" },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engagements",
        itemListElement: [
          { "@type": "Offer", name: "Production-readiness audit", price: "1500", priceCurrency: "USD" },
          { "@type": "Offer", name: "Hardening sprint", price: "6000", priceCurrency: "USD" },
        ],
      },
    },
  ],
};
