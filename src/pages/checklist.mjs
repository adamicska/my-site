import { pageHero, contactSection } from "../components/sections.mjs";

const items = [
  ["RLS is enforced, not just enabled", "A table with row-level security on and a permissive policy is the same as no RLS. Test as an anonymous caller with the public key."],
  ["Authorization is checked server-side", "Hiding a button is not a permission. Every admin or tenant-scoped route must check the role on the server."],
  ["The service-role key never reaches the client", "If it is in the bundle, in a public env var or in a committed file, consider it leaked. Rotate first, then fix the path."],
  ["Secrets are out of the bundle and the history", "Keys in client code, example files with real values, tokens in old commits. Deleting the commit does not un-leak the key."],
  ["Webhooks are idempotent and verified", "Retries are normal. A payment or provisioning webhook that runs twice must not charge twice or create duplicates."],
  ["Claims and bookings are atomic", "Check-then-insert is a race. Enforce the invariant with a constraint or a transaction, and return a clean conflict."],
  ["Tenant identity comes from the resource", "Clients should not send org_id. Derive it from the record the user is acting on, server-side."],
  ["Admin actions are protected and logged", "Role checks on every route, plus an audit trail for destructive or money-moving actions."],
  ["Uploads are validated and scoped", "Type, size, storage policy, and who can read the file afterwards. Public buckets are forever."],
  ["Backups exist and a restore has been tested", "An untested backup is a hope. Restore one table into staging and time it."],
  ["Errors are visible", "A denied query that renders as an empty state is a silent failure. Log it, surface it in development, alert on it in production."],
  ["Release and rollback are boring", "Env parity, migrations that run forward, a rollback path, and a deploy you can repeat at 6pm on a Friday."],
];

const body = `
${pageHero({
  crumbs: `<a href="/">Home</a> / Checklist`,
  kicker: "Free checklist",
  title: "The 12-point pre-launch checklist.",
  lead: "The checks I run first on an AI-built or fast-built app. It takes about 15 minutes and catches the failures that show up after launch, not before.",
})}

<section>
  <div class="wrap" style="max-width:860px">
    <p class="lead" style="max-width:64ch">No email required. Run it yourself, or send it to the developer who built the app. If three or more of these are unknown, an audit will pay for itself.</p>
    <ol class="checklist">
      ${items.map(([title, text]) => `<li><strong>${title}</strong>${text}</li>`).join("")}
    </ol>
    <div class="cta-row" style="margin-top:36px">
      <a class="btn" href="/audit/">See what the audit covers <span class="arrow" aria-hidden="true">→</span></a>
      <a class="btn ghost" href="/contact/">Ask me a question</a>
    </div>
    <p class="note" style="margin-top:32px">This is a checklist, not a security guarantee. It covers the failure modes I see most often in web and mobile products built on Supabase, Next.js and React Native.</p>
  </div>
</section>

${contactSection({ compact: true })}
`;

export default {
  path: "/checklist/",
  title: "The 12-point pre-launch checklist for AI-built apps",
  description:
    "A free 12-point checklist for AI-built web and mobile apps: RLS, authorization, secrets, webhooks, atomic bookings, backups and release safety.",
  body,
};
