import { site } from "../../site.config.mjs";
import {
  servicesSection,
  workSection,
  processSection,
  quotesSection,
  aboutSection,
  contactSection,
} from "../components/sections.mjs";
import { work } from "../content/work.mjs";

const hero = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <div class="status">
        <span class="dot" aria-hidden="true"></span>
        <span class="label">Available for audits from January</span>
      </div>
      <h1 class="serif">Web and mobile products, <em>production-ready.</em></h1>
      <p class="lead">I audit, harden and ship React/Next.js and React Native systems — including the security, data and performance decisions that decide whether they survive real users.</p>
      <div class="cta-row">
        <a class="btn" href="${site.booking}">Book a 20-minute diagnostic <span class="arrow" aria-hidden="true">→</span></a>
        <a class="btn ghost" href="/work/">See the work</a>
      </div>
      <div class="hero-meta mono">
        <span>10+ years</span>
        <span>Founder, YellowBall</span>
        <span>2 years, Security Journey</span>
        <span>Uruguay · GMT-3</span>
      </div>
    </div>

    <div class="panel" aria-hidden="true">
      <div class="panel-bar"><i></i><i></i><i></i><span class="panel-title">audit — ./your-app</span></div>
      <div class="panel-body">
        <div class="cmd">$ <b>audit</b> --scope web,mobile,data</div>
        <div class="row"><span class="k">auth / roles</span><span class="ok">12 checks ✓</span></div>
        <div class="row"><span class="k">rls / tenancy</span><span class="warn">2 weak policies</span></div>
        <div class="row"><span class="k">secrets in bundle</span><span class="warn">1 found</span></div>
        <div class="row"><span class="k">booking race</span><span class="warn">reproduced</span></div>
        <div class="row"><span class="k">web vitals</span><span class="ok">pass</span></div>
        <div class="row"><span class="k">test coverage</span><span class="k">14%</span></div>
      </div>
      <div class="panel-foot"><span>3 critical · 6 high</span><strong>report ready →</strong></div>
    </div>
  </div>
</section>

<div class="strip">
  <div class="wrap strip-inner">
    <span>YellowBall</span>
    <span>Security Journey</span>
    <span>BugZero</span>
    <span>Punta Houses</span>
    <span>React · Next.js · React Native · Supabase</span>
  </div>
</div>
`;

export default {
  path: "/",
  title: "Web and mobile products, production-ready",
  description:
    "Full-stack product engineer and architect. I audit, harden and ship React/Next.js and React Native systems — security, performance and multi-tenant design.",
  body: `${hero}
${servicesSection()}
${workSection(work)}
${processSection()}
${quotesSection()}
${aboutSection()}
${contactSection({ compact: true })}`,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Andrew Adamicska — product engineering",
      url: site.url,
      email: `mailto:${site.email}`,
      areaServed: "Worldwide",
      serviceType: [
        "Software architecture",
        "Application security audit",
        "Web application development",
        "Mobile application development",
      ],
      founder: { "@type": "Person", name: site.name },
    },
  ],
};
