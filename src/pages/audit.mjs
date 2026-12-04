import { site } from "../../site.config.mjs";
import { pageHero, contactSection } from "../components/sections.mjs";

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / Audit`,
  kicker: "For founders and teams shipping fast",
  title: "Find what the AI got wrong before your users do.",
  lead: "A 3–4 day audit of your web and mobile app: authorization, row-level security, secrets, payments and release risk. You get a written risk register and a clear rescue-or-rebuild call — not a 40-page scanner dump.",
})}

<section class="tight">
  <div class="wrap">
    <div class="cta-row" style="margin-bottom:56px">
      <a class="btn" href="${site.booking}">Book a 20-minute diagnostic <span class="arrow" aria-hidden="true">→</span></a>
      <a class="btn ghost" href="/checklist/">Get the free checklist</a>
    </div>

    <div class="split">
      <div>
        <div class="label" style="margin-bottom:14px">The problem</div>
        <h2 class="serif" style="margin-bottom:18px">It works, so nobody checked.</h2>
      </div>
      <div class="prose" style="max-width:none">
        <p>AI-built apps pass the demo and fail the audit. The failures are rarely crashes — they are silent: a policy switched on but doing nothing, an admin route that only checks “logged in”, a webhook that charges twice.</p>
        <p><strong>The three that show up most:</strong></p>
        <ol>
          <li><strong>Authorization in the UI.</strong> The button is hidden; the API route is not protected.</li>
          <li><strong>RLS that looks right.</strong> <code>ENABLE ROW LEVEL SECURITY</code> with a permissive policy is the same as no RLS.</li>
          <li><strong>Secrets and payments.</strong> Keys in the bundle, webhooks without idempotency, no rollback plan.</li>
        </ol>
        <p>If any of those is true, you do not have a security problem yet. You have a security problem with a launch date.</p>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Deliverables</div>
        <h2 class="serif">What you get.</h2>
      </div>
      <p>Every finding has evidence and a fix. No severity scores without a file or policy attached.</p>
    </div>

    <div class="services six">
      <div class="service">
        <div class="num">01 — REGISTER</div>
        <h3>Risk register</h3>
        <p>Every finding with severity, evidence, the file or policy involved, and the fix. Critical and High first; the rest in an appendix.</p>
        <div class="price">Written report · PDF + Markdown</div>
      </div>
      <div class="service">
        <div class="num">02 — ACCESS</div>
        <h3>Authorization and RLS matrix</h3>
        <p>Who can read, write and delete what — tested as an anonymous caller, a normal user and an admin. Not inferred from the code.</p>
        <div class="price">Tested against staging</div>
      </div>
      <div class="service">
        <div class="num">03 — EXPOSURE</div>
        <h3>Secrets and dependencies</h3>
        <p>Keys in the client bundle, service-role keys, exposed tokens, known CVEs, abandoned packages, and what is actually reachable.</p>
        <div class="price">Scans + manual review</div>
      </div>
      <div class="service">
        <div class="num">04 — MONEY</div>
        <h3>Payments and webhooks</h3>
        <p>Idempotency, retries, signature verification, the failure path when the provider times out.</p>
        <div class="price">Provider-specific</div>
      </div>
      <div class="service">
        <div class="num">05 — OPS</div>
        <h3>Release and recovery</h3>
        <p>Environment variables, migrations, backups, rollback, error tracking, logs you can actually read.</p>
        <div class="price">Checklist + gaps</div>
      </div>
      <div class="service">
        <div class="num">06 — DECISION</div>
        <h3>Rescue or rebuild</h3>
        <p>One page, no hedging: what to fix first, what to leave, and what it takes. A 30-day plan with effort estimates.</p>
        <div class="price">30-minute walkthrough</div>
      </div>
    </div>

    <div style="margin-top:34px;display:flex;gap:26px;flex-wrap:wrap;align-items:baseline">
      <div class="serif" style="font-size:34px">$1,500 fixed.</div>
      <div class="mono" style="font-size:13px;color:var(--muted)">3–4 working days · 50% credited against a hardening sprint · rush (48h) +50%</div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Process</div>
        <h2 class="serif">How the four days go.</h2>
      </div>
      <p>No production data, no code changes during the audit, no surprise invoices.</p>
    </div>
    <div class="steps">
      <div class="step"><div class="n">01</div><h3>Call</h3><p>20 minutes: stack, users, data, deadline. I tell you if an audit is overkill.</p></div>
      <div class="step"><div class="n">02</div><h3>Access</h3><p>Read-only repo, staging URL, a test account. I do not need production data.</p></div>
      <div class="step"><div class="n">03</div><h3>Audit</h3><p>Automated scans plus manual review of auth, tenancy, payments, uploads and admin.</p></div>
      <div class="step"><div class="n">04</div><h3>Report</h3><p>Walkthrough, risk register, decision. The report is yours whether we work together or not.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="split">
      <div>
        <div class="label" style="margin-bottom:14px">Fit</div>
        <h2 class="serif">Who this is for.</h2>
        <div class="prose" style="margin-top:22px">
          <ul>
            <li><strong>Founders pre-launch</strong> with users or payments about to go live.</li>
            <li><strong>Teams pre-diligence</strong> who need an independent opinion before a raise or enterprise deal.</li>
            <li><strong>Agencies</strong> that shipped an AI-built app and need a security partner behind the curtain.</li>
            <li><strong>Teams inheriting a codebase</strong> from a contractor or an AI tool and unsure what is underneath.</li>
          </ul>
        </div>
      </div>
      <div>
        <div class="label" style="margin-bottom:14px">Not a fit</div>
        <h2 class="serif">When to skip the audit.</h2>
        <div class="prose" style="margin-top:22px">
          <p>Apps with no users, no data and no launch date. Start with the free checklist instead — it is most of the value at zero cost.</p>
          <p>If you need a formal penetration test for compliance, this is not that. I will tell you and refer you.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="label" style="margin-bottom:14px">Reference build</div>
        <h2 class="serif">The standard I audit against.</h2>
      </div>
      <p>YellowBall is my own product: one monorepo, RLS from the first migration, and a database constraint that makes double booking impossible. <a href="/work/yellowball/">Read the build case study →</a></p>
    </div>
    <div class="quotes">
      <blockquote>
        <p>“He consistently scored higher than his peers each sprint.”</p>
        <cite>Engineering lead · 2-year engagement</cite>
      </blockquote>
      <blockquote>
        <p>“A great code writer… the consummate professional. I would not hesitate to hire him again.”</p>
        <cite>Product and engineering lead · long-term collaboration</cite>
      </blockquote>
    </div>
  </div>
</section>

<section>
  <div class="wrap" style="max-width:900px">
    <div class="label" style="margin-bottom:14px">FAQ</div>
    <h2 class="serif" style="margin-bottom:8px">Questions before you book.</h2>
    <div class="faq">
      <details><summary>Do you need production access?</summary><p>No. Read-only repo, staging, and a test account. If a finding requires production to confirm, I will ask and explain why first.</p></details>
      <details><summary>Is this a penetration test?</summary><p>No. It is a code and configuration audit focused on authorization, tenancy, secrets, payments and release risk. If you need a formal pentest for compliance, I will tell you and refer you.</p></details>
      <details><summary>What if you find nothing?</summary><p>Then you get a short report saying so, with the checks that were run and the parts that remain untested. That is a valid outcome and it is priced the same.</p></details>
      <details><summary>Can you fix what you find?</summary><p>Yes — a hardening sprint starts at $6,000 for 2–3 weeks. The audit fee is credited 50% against it.</p></details>
      <details><summary>Do you sign an NDA?</summary><p>Yes, yours or a mutual one. I can also work under a DPA if personal data is in scope.</p></details>
      <details><summary>What stacks do you cover?</summary><p>Best fit: React/Next.js, React Native/Expo, Node/TypeScript, Supabase/Postgres and AWS. I will say no to a stack I cannot audit properly.</p></details>
    </div>
  </div>
</section>

${contactSection({ compact: false })}
`;

const faq = [
  ["Do you need production access?", "No. Read-only repo, staging, and a test account. If a finding requires production to confirm, I will ask and explain why first."],
  ["Is this a penetration test?", "No. It is a code and configuration audit focused on authorization, tenancy, secrets, payments and release risk. If you need a formal pentest for compliance, I will tell you and refer you."],
  ["What if you find nothing?", "Then you get a short report saying so, with the checks that were run and the parts that remain untested. That is a valid outcome and it is priced the same."],
  ["Can you fix what you find?", "Yes — a hardening sprint starts at $6,000 for 2–3 weeks. The audit fee is credited 50% against it."],
  ["Do you sign an NDA?", "Yes, yours or a mutual one. I can also work under a DPA if personal data is in scope."],
  ["What stacks do you cover?", "Best fit: React/Next.js, React Native/Expo, Node/TypeScript, Supabase/Postgres and AWS. I will say no to a stack I cannot audit properly."],
];

export default {
  path: "/audit/",
  title: "Production-readiness audit for AI-built apps",
  description:
    "A 3–4 day audit for AI-built web and mobile apps: authorization, RLS, secrets, payments and release risk. Fixed fee, written findings, rescue-or-rebuild call.",
  body,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Production-readiness audit",
      provider: { "@type": "Person", name: site.name, url: site.url },
      areaServed: "Worldwide",
      description:
        "A fixed-fee audit of authorization, row-level security, secrets, payments and release risk for web and mobile applications.",
      offers: {
        "@type": "Offer",
        price: "1500",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};
