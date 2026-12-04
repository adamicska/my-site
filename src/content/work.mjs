export const work = [
  {
    slug: "yellowball",
    title: "YellowBall — one monorepo, web and native, secured by design",
    short: "YellowBall",
    year: "2024 — now",
    summary:
      "A pnpm monorepo with Next.js web, Expo mobile and a shared package, built around one Postgres schema: RLS from the first migration, server-derived tenancy, and a database constraint that makes double booking impossible.",
    tags: ["Monorepo", "Next.js", "React Native", "Supabase", "RLS", "Payments"],
    link: "https://www.yellowball.club/",
    body: `
<h2>The premise</h2>
<p>YellowBall is a social platform and marketplace for sports clubs: players, coaches, tournaments, court bookings, chat and payments. It is pre-launch, and the security work was not a cleanup phase at the end — it was part of the architecture from the first migration.</p>
<p>One repository, two clients, one backend. That constraint shapes the rest: a single schema, a single set of policies, and a shared contract between web and native.</p>

<h2>One repo, two clients</h2>
<ul>
  <li><strong>pnpm workspace</strong> with <code>packages/web</code> (Next.js 16, React 19), <code>packages/mobile</code> (Expo SDK 54), <code>packages/shared</code> (types, validation, hooks, auth) and <code>packages/themes</code>.</li>
  <li><strong>Shared package</strong> means a change to a type, query or validation rule is compiled against both clients. No duplicated contracts, no web/mobile drift.</li>
  <li><strong>80 Supabase migrations</strong> version the schema; generated database types keep the clients honest about what the database actually returns.</li>
  <li><strong>16 shared i18n namespaces</strong>, so English and Spanish do not drift between the two apps.</li>
</ul>

<h2>Tenancy and authorization</h2>
<p>Tenant-scoped tables enable row-level security in the migration that creates them. The team workflow treats any schema change as high-risk: grants and RLS policies are reviewed before merge, not after an incident.</p>
<ul>
  <li><strong>Tenant identity is derived server-side</strong> from the resource being acted on; clients never send <code>org_id</code> or <code>club_id</code> and expect it to be trusted.</li>
  <li><strong>Service-role keys stay server-side.</strong> The client bundle carries only the anon key, scoped by RLS.</li>
  <li><strong>Auth hardening:</strong> leaked-password protection enabled in Supabase Auth, role checks in API routes, and rate limiting at the Vercel WAF.</li>
  <li><strong>Security tooling in the loop:</strong> Snyk in the dependency workflow, Sentry on web and mobile, and a changed-file audit that blocks new <code>TODO</code>, <code>@ts-ignore</code>, <code>as any</code> and <code>console.log</code> from landing.</li>
</ul>

<h2>Booking integrity, enforced by Postgres</h2>
<p>The important invariant is not “check availability before insert”. It is a Postgres exclusion constraint that makes overlapping confirmed bookings for the same court and window impossible. The API maps the constraint violation (<code>23P01</code>) to <code>SLOT_TAKEN</code> — HTTP <strong>409</strong> — and refunds the loser rather than leaving a paid booking without a slot.</p>
<p>BDD scenarios cover the paths that matter: accepting a club court challenge books the court, cancelling releases it, and a non-participant cannot cancel. The invariant lives in the database, so a buggy client cannot bypass it.</p>

<h2>Payments and release discipline</h2>
<ul>
  <li><strong>dLocal Go</strong> for payments, refunds, webhooks and split payments, with confirmations handled server-side.</li>
  <li><strong>CI and hooks:</strong> type-check, lint, tests, BDD runner, Husky hooks, and the changed-file audit on every PR.</li>
  <li><strong>Staging before production</strong>, with a documented rollback and incident plan; mobile shipped through EAS builds and Play internal testing.</li>
  <li><strong>Observability:</strong> Sentry on both clients, structured server logs, and the Vercel WAF in front of the API.</li>
</ul>

<h2>What it proves</h2>
<p>Security is cheaper when it is a property of the architecture: one schema, one set of constraints, one place where tenancy is enforced. This is the standard I audit against — and the reason the audit starts with the data model, not the UI.</p>
<p class="note">Stack: pnpm monorepo, Next.js 16, React 19, Expo SDK 54, Supabase/Postgres, RLS, dLocal Go, Vercel, EAS, Play Console. Role: founder and full-stack engineer, 2024–present. Status: pre-launch.</p>
`,
  },
  {
    slug: "security-journey",
    title: "Security Journey — two years on an enterprise security platform",
    short: "Security Journey",
    year: "2024 — 2026",
    summary:
      "Admin tooling and the native app for a multi-tenant secure-code training product. SSO, accessibility gates and a very large React SPA.",
    tags: ["React", "React Native", "Cognito / SSO", "Accessibility"],
    link: "https://www.securityjourney.com/",
    body: `
<h2>The context</h2>
<p>Security Journey is an enterprise security-awareness platform: secure-code training, phishing simulation, assignments and reporting for companies that need to prove their engineers are trained. The product is multi-tenant by nature — every customer has its own users, roles, content and reporting boundaries.</p>
<p>I joined as a senior software engineer on a two-year contract and stayed for the full engagement.</p>

<h2>What I owned</h2>
<ul>
  <li><strong>The admin-facing application.</strong> The tooling customers use to manage users, assignments and reporting — the part of the product where permissions and bulk actions meet real data.</li>
  <li><strong>The native mobile app.</strong> Feature work through release, on React Native.</li>
  <li><strong>Several projects end to end.</strong> Scoping, technical direction and delivery across the admin and mobile surfaces.</li>
</ul>

<h2>The environment</h2>
<p>A large React SPA — Webpack, Redux/Rematch, PrimeReact, i18next — against a Rails API. Login through Cognito and enterprise SSO. Datadog RUM for real-user monitoring, LaunchDarkly for flags, and <code>pa11y-ci</code> accessibility gates in CI.</p>
<p>Most of my fixes started where auth, permissions and rendering edge cases meet: an admin action that looked available but was not permitted, a screen that rendered before the role was known, a translation key that surfaced raw in a toast.</p>

<h2>What I took from it</h2>
<ul>
  <li><strong>Multi-tenant means every screen has a “who is allowed” question.</strong> Hiding a button is not authorization.</li>
  <li><strong>Accessibility is a release gate, not a cleanup task.</strong> Putting pa11y in CI changes what gets merged.</li>
  <li><strong>Enterprise software is mostly edge cases.</strong> SSO users without a local password, admins who create users, tenants with different policies. The happy path is the easy part.</li>
</ul>
<p class="note">Stack: React, React Native, TypeScript, Ruby on Rails API, AWS/Cognito, Datadog RUM, LaunchDarkly, pa11y-ci. Role: senior software engineer, 2-year contract.</p>
`,
  },
  {
    slug: "bugzero",
    title: "BugZero — keeping enterprise IT from breaking",
    short: "BugZero",
    year: "2022 — 2024",
    summary:
      "One of three engineers on an IT-resilience product that surfaces vendor bugs and operational risk inside ServiceNow. I owned the frontend end to end.",
    tags: ["React", "Next.js", "AWS", "DynamoDB", "Enterprise"],
    link: "https://www.findbugzero.com/",
    body: `
<h2>The product</h2>
<p>BugZero (FindBugZero) is an IT-resilience product for enterprises. It consolidates operational bugs reported by IT vendors, filters and enriches them against the customer’s environment, and surfaces the critical risks inside ServiceNow so teams can fix them before they become outages.</p>
<p>The problem it addresses is expensive and unglamorous: vendor software mistakes that are not CVEs, but still take down systems. The company frames the average cost of those outages at $8.7M per enterprise, and the compliance pressure — including fines up to 2% of revenue — is real.</p>

<h2>My role</h2>
<p>I was one of three engineers on the project, and I owned the frontend end to end:</p>
<ul>
  <li><strong>The marketing website</strong> — the public face of the product, built to explain a category that did not have a name yet.</li>
  <li><strong>The Open Defect Database</strong> — the searchable database of operational bugs, from design to production.</li>
  <li><strong>The client-facing application</strong> — the product customers used to see their exposure and act on it.</li>
</ul>
<p>Architecture on AWS Amplify, Cognito and DynamoDB. I led most releases, owned code review and testing, and ran the delivery cadence (epics, stories, sprints) across a distributed team.</p>

<h2>What was hard</h2>
<ul>
  <li><strong>Explaining a new category.</strong> “Operational bugs” needed a definition, a comparison to CVEs, and a reason to care before the site could sell anything.</li>
  <li><strong>Data that has to be trusted.</strong> A defect database is only useful if the enrichment is right; a false negative is worse than no result.</li>
  <li><strong>Enterprise integration.</strong> Surfacing risk inside ServiceNow means fitting an existing workflow, not inventing a new one.</li>
</ul>

<h2>What I took from it</h2>
<p>Reliability is a product feature, not an infrastructure detail. The teams that avoid outages are the ones that treat vendor risk, change management and operational data as first-class — and the software that helps them has to be faster and clearer than the spreadsheet it replaces.</p>
<p class="note">Stack: React, Next.js, AWS Amplify, Cognito, DynamoDB, Tailwind, Contentful, Jest, Playwright. Role: frontend lead / full-stack engineer, 2022–2024.</p>
`,
  },
  {
    slug: "auction-platform",
    title: "Auction platform — architecture before code",
    short: "Auction platform",
    year: "2026",
    summary:
      "Tenancy, invariants and a 12-week plan for a real-time auction product: one open lot per auction, enforced by the database rather than a convention.",
    tags: ["PostgreSQL", "Multi-tenant", "System design"],
    body: `
<h2>The brief</h2>
<p>A real-time auction product: multiple auction houses, each running scheduled events with live bidding, chat and a countdown. The commercial requirement — “one active lot at a time” — sounds like a UI rule. It is a data invariant, and treating it as a UI rule is how double-sold lots happen.</p>

<h2>The design</h2>
<ul>
  <li><strong>Shared schema, org_id everywhere.</strong> Tenancy is a data boundary, not a deployment boundary: one migration path, one connection pool, cross-tenant reporting without a second system.</li>
  <li><strong>Composite foreign keys.</strong> A lot cannot point at another org’s auction; a bid cannot point at another org’s lot. Postgres rejects the reference, not a service.</li>
  <li><strong>A partial unique index</strong> enforcing one open lot per auction: <code>create unique index … where status in ('open','closing')</code>. Two open lots become physically impossible, even with a buggy service or a manual SQL fix.</li>
  <li><strong>RPC discipline.</strong> Clients never send <code>org_id</code>; server functions derive it from the resource id and never trust a body field.</li>
  <li><strong>pgTAP isolation tests in CI</strong> that create two orgs and assert every table returns zero rows across the boundary.</li>
</ul>

<h2>The delivery plan</h2>
<p>A 12-week pilot: marketplace shell, auction mechanics, buy-it-now and pre-bids, moderation, and a full rehearsal before the first real sale. The plan was staged so the current product kept running while the new engine was built.</p>

<h2>Why it matters</h2>
<p>Most “we’ll add security later” decisions are architecture decisions made early and paid for late. A schema with tenancy and invariants built in costs a little more in week one and removes an entire class of incident later.</p>
<p class="note">Status: architecture and delivery plan. Stack: PostgreSQL, Supabase, Next.js, realtime.</p>
`,
  },
];

export const bySlug = (slug) => work.find((w) => w.slug === slug);
