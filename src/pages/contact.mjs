import { site } from "../../site.config.mjs";
import { pageHero } from "../components/sections.mjs";

const mailSubject = encodeURIComponent("Diagnostic call — my app");
const mailBody = encodeURIComponent(
  "Stack:\nStage (demo / live / paying users):\nDeadline:\nWhat worries me:\nRepo or URL (optional):\n"
);

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / Contact`,
  kicker: "Contact",
  title: "Send me the shape of it.",
  lead: "Stack, stage, deadline, and the part that worries you. I will tell you honestly whether I am the right fit and what I would do first.",
})}

<section>
  <div class="wrap split">
    <div>
      <div class="label" style="margin-bottom:14px">What to include</div>
      <h2 class="serif" style="margin-bottom:18px">Five lines are enough.</h2>
      <div class="prose">
        <ul>
          <li><strong>Stack</strong> — framework, database, hosting.</li>
          <li><strong>Stage</strong> — demo, live, paying users, or pre-launch.</li>
          <li><strong>Deadline</strong> — launch date, raise, diligence call.</li>
          <li><strong>What worries you</strong> — the bug, the review, the data.</li>
          <li><strong>Link</strong> — repo or staging URL, if you want a first read.</li>
        </ul>
        <p>No deck needed. I answer within one business day, usually sooner.</p>
      </div>
    </div>
    <div>
      <div class="label" style="margin-bottom:14px">Direct</div>
      <h2 class="serif" style="margin-bottom:18px">Pick a channel.</h2>
      <div class="prose">
        <p><a class="btn" href="mailto:${site.email}?subject=${mailSubject}&body=${mailBody}">Email me <span class="arrow" aria-hidden="true">→</span></a></p>
        <p style="margin-top:26px"><a href="${site.linkedin}" rel="noopener">LinkedIn — /in/adamicska-dev</a><br>
        <a href="${site.github}" rel="noopener">GitHub — /adamicska</a></p>
        <p class="note" style="margin-top:26px">Remote · Punta del Este, Uruguay (GMT-3) · English and Spanish · response under 24h.</p>
        <p class="note">For audits: read-only repo access and a staging account are enough. I do not need production data.</p>
      </div>
    </div>
  </div>
</section>

<section class="contact">
  <div class="wrap contact-grid">
    <div>
      <div class="label" style="color:#8d93a0;margin-bottom:14px">Prefer a call?</div>
      <h2 class="serif">Twenty minutes, no pitch.</h2>
      <p style="margin:22px 0 30px">Bring the stack and the problem. If an audit is not worth it, I will say so on the call.</p>
      <div class="cta-row">
        <a class="btn light" href="mailto:${site.email}?subject=${encodeURIComponent("20-minute diagnostic")}">Request a time <span class="arrow" aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="contact-meta">
      <div>Diagnostic calls — email for a time</div>
      <div><a href="mailto:${site.email}">${site.email}</a></div>
      <div>GMT-3 · overlaps US East and Europe</div>
    </div>
  </div>
</section>
`;

export default {
  path: "/contact/",
  title: "Contact",
  description:
    "Tell me the stack, the stage and the deadline. I answer within one business day, GMT-3.",
  body,
};
