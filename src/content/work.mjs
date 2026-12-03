export const work = [
  {
    slug: "yellowball",
    title: "YellowBall — a social marketplace that had to survive real users",
    short: "YellowBall",
    year: "2024 — now",
    summary:
      "RLS gaps, race-safe booking, realtime and payments across a Next.js web app and an Expo mobile app. The app looked fine; the database disagreed.",
    tags: ["Next.js", "React Native", "Supabase", "RLS", "Payments"],
    link: "https://www.yellowball.club/",
    body: `
<h2>The situation</h2>
<p>YellowBall is a live product: players find clubs and coaches, book courts, join challenges, chat, and pay through dLocal. The web app and the React Native app share one Supabase/Postgres backend, and every row belongs to a club, a player, or both.</p>
<p>It worked. That was the problem. The app looked correct in every role we tested by hand — until users started reporting things that made no sense: the feed loaded for some players and came back empty for others; player search returned zero results for accounts that existed; a booking occasionally lost a slot to another user at the same moment.</p>
<p>None of these looked like security bugs. They looked like UI bugs, or flaky queries, or caching.</p>

<h2>What was actually happening</h2>
<h3>RLS denials were being swallowed</h3>
<p>The rows were protected by Postgres row-level security. When a policy denied a read, Supabase returned an error (<code>42501</code>), the client treated it as “no data”, and the UI rendered an empty state. No error boundary, no toast, no log the user could see.</p>
<p>So the app was simultaneously leaking nothing in the cases we noticed, and silently failing in the cases we didn’t. The fix was not “add a policy”. It was to trace which query hit which policy, decide whether the policy or the query was wrong, and make the failure visible in development and test.</p>

<h3>Booking was a race, not a transaction</h3>
<p>Court booking checked availability, then inserted the booking. Two users tapping at the same time both passed the check and both inserted. The database had no constraint that made a double booking impossible.</p>
<p>The fix moved the decision into the database and the server function: slot acceptance becomes an atomic operation that returns <strong>409</strong> when the slot is taken, the client reverts its optimistic UI, and the same rule covers challenge acceptance.</p>
<p>That is the difference between “we check” and “it cannot happen”: the invariant lives where the data lives.</p>

<h2>What else was hardened</h2>
<ul>
  <li><strong>Push delivery</strong> moved to a versioned cron worker that reads its URL and secret from Vault, so rotating credentials does not require a redeploy.</li>
  <li><strong>Secrets</strong> kept out of the client bundle; service-role keys never shipped to the app.</li>
  <li><strong>Release path:</strong> Expo/EAS build, Play internal track, version codes verified through the Play Developer API before promotion.</li>
  <li><strong>Regression coverage</strong> on the paths that had broken: feed, search, booking, challenge acceptance.</li>
</ul>

<h2>The result</h2>
<ul>
  <li>The feed and player search return correct data for every role, and a denied read is a visible, testable failure instead of an empty screen.</li>
  <li>Double booking is structurally impossible rather than unlikely.</li>
  <li>Push credentials rotate without a release.</li>
  <li>The team has a release checklist and a test path for the exact bugs that used to reach production.</li>
</ul>

<h2>What this means for your product</h2>
<p>If your app was built quickly — by an agency, by an AI tool, or by a founder under launch pressure — the symptoms are usually the same:</p>
<ol>
  <li><strong>Silent failures.</strong> A denied query looks like an empty state, so nobody notices until a customer does.</li>
  <li><strong>Client-side authorization.</strong> The button is hidden, but the API route only checks that you are logged in.</li>
  <li><strong>Invariants that live in code.</strong> “We check before we insert” is not a constraint; it is a hope.</li>
  <li><strong>No rollback or release discipline.</strong> Every deploy is a small adventure.</li>
</ol>
<p>An audit finds these in days, not months. The fix is usually smaller than the fear: a handful of policies, a server-side check, a constraint, and a test that proves it stays fixed.</p>
<p class="note">Stack: Next.js, TypeScript, React Native (Expo), Supabase/Postgres, RLS, dLocal Go, Vercel, EAS, Play Console. Role: founder and full-stack engineer, 2024–present.</p>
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
