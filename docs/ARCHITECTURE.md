# Peoplearound — Architecture

*Derived from the PRD technical sections · Draft v2 (project pivot)*

This document describes the system architecture for Peoplearound. It expands on [PRD §4](PRD.md#4-technical-architecture) and should be read alongside the [Data Model](DATA_MODEL.md).

## Design philosophy

The architecture exists to protect one thing: a **trustworthy record of what people actually built together**. Every technical decision below serves the anti-gaming boundary — the rule that worth is acknowledged by others, never self-declared. If a choice would let a user manufacture their own credit (or approve their own membership), it is wrong by definition.

## Current implementation (web MVP — live)

| Layer | Technology | Role |
|---|---|---|
| Web client | Next.js 16 (App Router) + React 19 + Tailwind v4 | Feed, project pages, create flow, join/approve UI |
| Hosting | Vercel | Auto-deploy from `main` + CLI deploys via `npm run ship` |
| Backend / DB | Supabase Postgres + RLS | `profiles` · `projects` · `stars` · `memberships` · `contributions` · `attestations` · `events` · `rsvps` · `project_updates` · `project_flags` · `project_views` · `user_action_log`; membership + trust rules enforced in RLS, confirmation in a security-definer function |
| Auth | Supabase Auth via `@supabase/ssr` | Email/password + magic link; session refresh + route guard in `src/proxy.ts` (Next 16's renamed middleware) |
| Geo | PostGIS + `neighborhoods` table | Hard neighborhood boundary in RLS; `find_neighborhood(lat,lng)` matches browser geolocation to a boundary polygon |
| Realtime | Supabase Realtime | `LiveRefresh` client component subscribes (RLS-filtered) and refreshes the feed + project pages on change; live chat delivery on `messages` |
| Communities | `neighborhoods.kind` + `community_members` | Multi-membership across neighborhood/cultural/hobby/identity/geographic/interest communities; `profiles.neighborhood_id` stays the primary and drives the feed |
| Messaging | `conversations` · `conversation_participants` · `messages` | `/chats`; participant-scoped RLS via the `is_participant()` security-definer helper; `last_read_at` unread tracking |
| AI idea shaping | Next.js route handler → DeepSeek (primary), Claude Haiku (fallback) | `/api/shape-idea`: free-form (typed or dictated) idea → structured `{title, description, category, state, tip}`; DeepSeek JSON mode with Claude Haiku 4.5 structured outputs as fallback; auth-gated and capped at 20/user/day; browser Web Speech API for voice input |
| Storage | Supabase Storage (`profiles`, `projects` buckets) | Avatars, covers, project photos; own-folder RLS, downscaled client-side before upload (see [SCALING](SCALING.md)) |
| Migrations | `supabase/migrations/` + `scripts/db-apply.mjs` | Idempotent SQL applied via the Supabase Management API |

## Target architecture (as the trust layer ships)

| Layer | Technology | Role |
|---|---|---|
| Installed web app | PWA (manifest + service worker) | Home-screen install, `/offline` fallback, opt-in Web Push via VAPID — the bridge until React Native |
| Mobile client | React Native + Expo | iOS/Android app; managed builds, OTA updates, push, camera, location |
| Geo | PostGIS | Location-radius queries for hyperlocal feed, projects, offers |
| Realtime | Supabase Realtime | "What's happening?" feed and live project updates |
| Storage | Supabase Storage | Project / event / offer photos |
| Trust logic | Supabase Edge Functions (Deno/TS) | Acknowledgment, attestation, reputation — server-side only |
| AI agent | Server-side → Claude API | Idea shaping (live), stall nudges, off-ramps; learns from acknowledgment data |
| Push | Expo Notifications | Stars received, join requests, contribution acknowledged, event reminders |

## Component view (target)

```
┌─────────────────────────────────────────────┐
│      Web (Next.js) + Mobile (RN/Expo)        │
│  Around · Projects · Create · Offers · Me    │
└───────────────┬──────────────────┬───────────┘
                │ realtime          │ RPC / writes
                │ subscribe         │
        ┌───────▼───────┐   ┌───────▼─────────────────┐
        │ Supabase       │   │ Server logic             │
        │ Realtime       │   │  • approve membership    │
        └───────┬───────┘   │  • accept contribution   │
                │           │  • attest contribution   │
                │           │  • compute reputation    │
                │           │  • AI agent (Claude API) │
                │           └───────┬─────────────────┘
                │                   │ privileged writes
        ┌───────▼───────────────────▼─────────────────┐
        │        Postgres + PostGIS (RLS on)           │
        │  profiles · neighborhoods · projects ·       │
        │  stars · memberships · contributions ·       │
        │  attestations · events · offers ·            │
        │  reputation (derived)                        │
        └───────────────────────┬─────────────────────┘
                                 │
                         ┌───────▼───────┐
                         │ Supabase      │
                         │ Storage       │
                         └───────────────┘
```

## Critical architectural rules

These are non-negotiable invariants. They are restated here because they constrain every feature.

### 1. Trust-sensitive logic is server-only

Membership approval, acknowledgment, attestation, and reputation **never** run in the client or in raw client-writable SQL. Today RLS enforces the membership rules; as the trust layer grows, Edge Functions hold the privileged write paths with RLS as backstop. The client may *request* to join, accept, or attest, but the state transition and all validation happen server-side.

### 2. No self-approval, no self-crediting — enforced in the database

Live today: a join request can only be created by the requester, always as `pending`, and only the project's founder can flip it to `accepted` — RLS makes self-approval impossible. Also live: a contribution can only be inserted by its contributor, always as `logged`; only the founder can accept, never their own work; an attester must differ from both the contributor and the founder; and `confirmed` is reachable only through a server-side security-definer function — clients cannot write it.

### 3. Neighborhood is a hard boundary *(live)*

RLS scopes reads and writes to a user's neighborhood. There is no global social graph. A user cannot see, star, or join projects outside their neighborhood: the `projects` select policy checks the viewer's `profiles.neighborhood_id`, and every child table (stars, memberships, contributions, attestations, events, rsvps) inherits the boundary because its policies require a visible project. Projects are stamped with the founder's neighborhood by a database trigger — the client cannot place a project elsewhere. Today the neighborhood is self-selected (list or geolocation match); *verification* (phone + address) is a later phase.

### 4. Failure is invisible

There is no "failed" state exposed in any API response or UI. Projects move `idea → active → completed`, or are quietly `archived`. No endpoint returns a failure flag; the off-ramp is handled by the AI agent, gently.

## Membership flow (live)

```
(neighbor) ──ask to join──> pending ──(founder accepts)──> accepted
     │                        │                               │
     │                        └──(founder declines)──> row deleted
     └──(cancel request / leave at any time)──> row deleted, no penalty
```

- RLS: insert only as self + `pending`; update only by founder; delete by self (leave) or founder (remove).
- The founder is the implicit first team member and has no membership row.

## Contribution & attestation flow (live)

The trust core, expressed as a state machine:

```
logged ──(founder accepts)──> accepted ──(≥1 co-attestation)──> confirmed
   │                                                              ▲
   └──(founder unresponsive 7 days)──> community attestation ─────┘
```

- **logged** — an accepted teammate records a contribution (RLS: own rows only, always `logged`; the founder has no membership row and therefore cannot log their own credit). While `logged`, the contributor may withdraw it and the founder may quietly decline it.
- **accepted** — founder confirms it landed (RLS: founder only, never the contributor, only the `logged → accepted` step).
- **confirmed** — at least one co-participant or witnessing stargazer attests (never the contributor, never the founder — acceptance and attestation must come from two different people). Only confirmed contributions count toward reputation and trigger the acknowledgment moment.
- **Founder bypass** — if the founder does not act within 7 days, community attestation alone moves a contribution to `confirmed`, so credit routes around a flaky founder.
- **Server-only confirmation** — the `confirmed` transition exists solely inside `reconcile_contributions()`, an idempotent security-definer function called after accept/attest actions and on project page load (which is what makes the 7-day window take effect lazily, with no cron needed). No client write path can produce `confirmed`.
- **Leaving** — a teammate may leave at any time (their membership row is deleted); contribution rows are retained, so previously `confirmed` work survives with no penalty.

The **"merged commit" test** is enforced semantically: a contribution should correspond to the project moving to a new state. This is a product rule reinforced by the acceptance step rather than something the system can fully verify automatically — see the *unit problem* in [PRD §7](PRD.md#7-risks-and-open-questions).

## Frontier locations (live)

How Peoplearound expands to places it doesn't cover yet — and why bots can't
abuse it:

```
logged-out visitor ──(browser geolocation popup)──> locate_teaser (anon RPC)
        │ match                                          │ no match
        ▼                                                ▼
"You're near Oak St — 34 neighbors"        PREVIEW only: Nominatim name,
+ pa-hood cookie                           "sign up to put it on the map"
        │                                  + pa-frontier coords cookie
        └───────────────┬──────────────────┘
                        ▼  (account created — first signed-in visit)
        home page claims the cookie: existing hood assigned, OR the new
        place is REGISTERED (register_frontier_location, service-role only)
        → visitor becomes its first neighbor → one ops alert email (Resend)
```

Defense in depth on the anonymous surface, outermost first:

1. Browser geolocation consent (nothing happens without it).
2. Same-origin check + in-memory per-IP throttle on `/api/register-location`.
3. **A signed-up account is required to create a location** — anonymous
   visitors get a read-only name preview; the strongest wall.
4. `register_frontier_location` is executable by `service_role` only (anon
   direct-RPC calls get `permission denied`).
5. Hard caps in the database: ≤3 new places per (salted, hashed) IP per
   24 h, ≤25 globally — which transitively bounds ops emails and Nominatim
   usage. Dedup: boundary match → neighborhood-center distance (<15 km) →
   nearest pinned project (<15 km).
6. `locate_teaser` stays anon-callable but returns only a neighborhood name
   and two aggregate counts.

Growth incentives built on this flow (founding neighbors, invite
attribution) are specified in [INCENTIVES.md](INCENTIVES.md).

## Reputation pipeline (planned)

Reputation is **derived, never directly writable**. It is computed (in Edge Functions / scheduled jobs) from `confirmed` contributions and their attestations:

- Impact-weighted, not volume-counted — a contribution that unblocked a stalled project outweighs many trivial ones.
- Contextual — surfaced as "trusted on X in this neighborhood," only where relevant.
- Private by default — each user sees their own history; **no public individual leaderboard** exists at any layer.

## AI agent

The agent's first job — **idea shaping** — is live: [`/api/shape-idea`](../src/app/api/shape-idea/route.ts) takes a free-form description (typed, or dictated via the browser's Web Speech API) and returns a structured draft (`title`, `description`, `category`, `state`, plus one improvement `tip`) using Claude structured outputs. It requires a signed-in user, degrades gracefully when unconfigured, and never blocks the manual form.

Later jobs (stall nudges, dignified off-ramps) follow the same constraint: the agent's success metric is **human** joins, contributions, and acknowledgments — not agent interactions. The acknowledgment ledger doubles as the agent's training signal. If usage data shows agent interactions rising relative to human activity (the anti-metric in [PRD §6](PRD.md#6-success-metrics)), that is treated as a regression.

## Performance posture

Every page here is server-rendered from several Postgres queries, so the thing
that decides how fast it feels is not SQL — the queries return dozens of rows
in single-digit milliseconds — but **how many round trips happen one after
another**. Compute (Vercel `iad1`) and the database (Supabase `us-east-1`) are
co-located, so a round trip is cheap; a queue of them is not.

Measured on production: the server returns its first byte in a steady ~250ms.
What varied, sometimes to several seconds, was how long the streamed body took
to finish — which is exactly the time spent waiting on queued queries.

- **Fan out, don't queue.** `/people` ran five independent queries in sequence
  (feed cards, open asks, memberships, community pins, group pins) and
  `/explore` six (star and RSVP counts, milestone, asks, the community
  directory, member tallies, badges). None needed another's answer. Both are
  now a single `Promise.all`, which took `/people` from about 2.1s to under
  1s and `/explore` from 4.2s to about 1s.
- **Ask the database to count.** The rail's "Local Faves" badge used to select
  every star row the viewer could see and count distinct projects in Node, on
  every page load, because the badge lives in the shell. `visible_faves_count()`
  (migration 0054) returns the number instead: 397ms and 46 rows became 118ms
  and none. It is SECURITY INVOKER, so row-level security decides what is
  counted exactly as before.
- **Verify the session locally, once.** `auth.getUser()` is a network call to
  the auth server — about 130ms — and every page paid for it at least twice:
  in the proxy to guard the route, then again in the render (and a third time
  on the seventeen pages that called it themselves rather than sharing). The
  project signs its tokens with an asymmetric key (ES256), so the signature
  can be checked against the published public key instead. `verifiedClaims()`
  in `src/lib/supabase/claims.ts` fetches that key set once per server
  instance, keeps it ten minutes, and hands it to `getClaims()`, which then
  verifies in about a millisecond; the proxy and `currentUser()` both use it,
  and `currentUser()` is wrapped in React's `cache` so a render asks once.
  First byte fell by 110–190ms on every signed-in page. What is given up: a
  session revoked elsewhere stays valid here until its token expires, at most
  an hour. Server actions and route handlers still call `getUser()` — they
  run once, on a write, where the freshest answer is worth the trip.
- **The frame first, the content when it is ready.** `AppShell` used to be one
  async component that awaited the profile and six counts before returning a
  tag, and every page awaited all of its own data before rendering the shell
  at all — so the document was held until the slowest query anywhere on the
  page came back. Now the shell is synchronous, its personal parts (rail
  counts, top bar, admin picker) each stream behind their own `<Suspense>`,
  and every signed-in page is a thin default export that renders
  `<AppShell><Suspense fallback={<ContentSkeleton/>}><Body/></Suspense></AppShell>`.
  The first byte carries the whole frame and a skeleton; the browser starts on
  styles, scripts and fonts while the body's reads are still out. Two things
  follow from this and are worth knowing: a `redirect()` or `notFound()`
  thrown inside a body now happens after the response has started, so it
  arrives as a client-side redirect or not-found rather than a 307/404 (the
  proxy still answers signed-out visitors with a real redirect); and **an
  HTTP 200 no longer means the page worked** — a body that throws leaves the
  frame intact. `npm run smoke` exists for that reason: it signs in a
  throwaway account and reads each page's stream the way a browser does.
- **One read for the frame** (migration 0057). Profile, six rail counts, the
  inbox and its unread count, your saved location, your memberships and those
  communities' centres were twelve API requests on every page view.
  `shell_state()` returns them as one JSON document — SECURITY INVOKER and
  keyed on `auth.uid()`, so row-level security applies exactly as it did to
  the separate queries and there is no argument through which to ask about
  anyone else. `shellState()` in `src/lib/shell.ts` memoises it per render;
  the sidebar, top bar, map shell, `currentProfile()` and `myMapCenter()` all
  read from it, and each keeps its old direct query as a fallback should the
  call fail.
- **Count requests, not just milliseconds.** The reason that last change
  matters is not that twelve requests are slow — each takes about 30ms from
  the function. It is tail latency. Measured from inside Vercel, roughly one
  read in twenty-five to the database API takes between 300ms and 2.4s, with
  a warm connection pool and over a single HTTP/2 connection alike, so it is
  not connection setup. The database host is the smallest Supabase offers:
  428 MB of RAM, 330 MB of it in swap, 133 million major page faults since
  boot — while `pg_stat_statements` shows no application query averaging
  over 200ms. The host is paging itself back in. A page is as slow as its
  slowest read, so a page making twenty-five reads met a slow one on most
  views, and a page making six mostly does not. **The remaining fix is not
  in this repository: move the project off the Free plan's Nano instance**
  (see IDEAS_2026-09-18 §D1). Until then, and after, every read removed from
  a page is a lottery ticket not bought.
- **Watch for unbounded selects.** Anything that reads a table which grows
  without limit — stars, messages, notifications, views — needs a filter, a
  `limit`, or an aggregate done in Postgres. A page that is fine at 46 rows is
  not evidence of anything. Five places were violating this and are fixed: the
  map counted every profile row to caption a pin, Explore read every membership
  row to tally its directory, Local Faves read every project and every star to
  rank twenty of them, and the profile page read every star for two answers
  about one person.
- **Count requests, not queries.** Most of what follows is one idea. A page
  making twenty small requests is not twenty times slower than one making one —
  it is *as slow as its slowest*, and roughly one read in twenty-five is slow.
  So the lever is the count, and the shape of the fix is always the same: a
  `security invoker` function returning one JSON document, with the assembly
  left in TypeScript where it stays legible and can change without a migration.
  Invoker is the load-bearing word — every table inside is still read under the
  caller's row-level security, so one of these can never widen what someone
  sees.

  | function | replaces | used by |
  |---|---|---|
  | `shell_state` (0057, 0064) | 12 requests | every signed-in page |
  | `feed_material` (0060) | 5 | People around, Explore, Projects |
  | `community_directory` (0061, 0065) | 2, one a full-table scan | People around, Explore, the map |
  | `badge_material` (0062) | 6 | profile, Explore, a project page |
  | `community_milestone_counts` (0062) | 3 | Explore |
  | `top_faves`, `profile_stars` (0063, 0071) | 2 full-table scans, and the map's refetch | Local Faves, profile |
  | `neighborhood_snapshot` (0065) | 4 | People around |
  | `project_detail` (0066) | 9 | a project page |
  | `profile_page` (0069) | 13, in two waves | profile |
  | `feed_material_for_communities` (0070) | 2, in a chain | People around |
  | `event_page` (0075–0077) | the page that did not exist | an event |
  | `public_event` (0074, 0076) | — | a published event, read by strangers |

  Measured from the database's own side, the sixteen signed-in pages went from
  273 statements per load to 160, and a second pass took them to 126: the
  landing feed from 44 to 20, a project page from 34 to 6, the profile from 46
  to 4. `npm run budget` measures this against a per-page ceiling and fails
  when one is exceeded; raise a budget deliberately, in a commit that says why.
- **A chain costs more than a crowd.** After the count, what decides a page's
  time is how many of its requests wait on another. `/people` waited on three
  in a row — the frame's read, then the ids of your communities' projects, then
  the feed for those ids — and the middle one only handed the database back a
  list it could have made itself; `feed_material_for_communities` takes the
  community ids. `/events`, `/ideas` and `/faves` each fetched their projects a
  second time, after everything else, just for the coordinates; they build
  their pins from the rows they already hold (`projectPinsFrom`). `/analytics`
  queued a read behind a list it never used, `/explore` ran a second wave that
  needed nothing from the first, and `/recap` and `/events` asked again for the
  neighborhood and communities the frame had already loaded. On `/people`,
  requests that depend on nothing are started before the frame's read is
  awaited and joined after it.
- **Don't pay for what cannot show.** `/explore` ran two counts on every visit
  to decide a nudge that only an account younger than thirty days can see.
  Older accounts no longer run them.
- **Take data, do not re-fetch it.** `myWorldPins` made seven requests of its
  own to draw the profile map, and the page calling it had already fetched six
  of the seven. It is a pure function over what the page holds now. Explore
  carried a copy of `loadFeedCards` — five queries and sixty lines of assembly,
  character for character — and is a caller instead. A self-contained helper is
  worth it right up until the containment is the cost.
- **Index before it hurts, not after** (migration 0067). Two columns the frame
  filters on for every single page load had no usable index:
  `community_members.user_id` and `rsvps.user_id`, each covered only by a
  composite key whose *second* column it is. An index on a hundred-row table is
  instant; the same statement on nine million rows is an outage.
- **Poll at the rate work appears.** The crawler and the city importer lease one
  item and schedule the next hours out — 48 for a source, a day for a city —
  and both woke every ten minutes, finding nothing roughly fourteen times in
  fifteen. Half-hourly costs nothing in freshness. The welcome mailer and the
  push sender stay at ten minutes, because those are latency a person feels.
- **Public pages are static; the front door is small.** `/city` and every
  `/city/[slug]` show only public data, so they read it through an anonymous
  client (`src/lib/supabase/anon.ts`) that touches no cookies — reading cookies
  is what forces a page to render per request — and are prerendered and served
  from the CDN, refreshed hourly. The login page's live tally is cached for
  five minutes, and the page no longer ships the Supabase client at all: its
  "people near you" check is one call to `/api/register-location`. Realtime
  (`LiveRefresh`) and the photo uploaders import the client when they are
  used, not with the page. The hero is AVIF at 130 KB (WebP and JPEG behind it
  in `image-set()`), where it was a 510 KB JPEG; card photos are lazy `<img>`
  elements rather than CSS backgrounds, which browsers fetch eagerly; avatars
  are resized to 512px before upload, covers and project photos to 1600px.
- **Let browsers keep what does not change.** Next serves everything in
  `public/` with `max-age=0, must-revalidate`, so each picture on a page cost a
  304 round trip — and a billed edge request — on every load; `/people` lists
  up to a hundred neighbors. `avatars/`, `faces/` and `photos/`, which git
  history shows have never been modified in place, now get a week, then a month
  of `stale-while-revalidate` (`next.config.ts`). The logo and icons keep the
  default on purpose: `logo.svg` has been rewritten 25 times. In Storage,
  project photos live at unique paths with a one-year cache. Avatars and covers
  are overwritten at a fixed path with `?v=` in the stored URL and stay at an
  hour: measured, Supabase's CDN answered a never-requested `?v=` from cache,
  and served the old bytes for at least twenty seconds after an overwrite, so a
  longer cache there needs unique paths first.
- **The service worker stays out of the way.** A worker with a fetch handler
  stands in front of every request, and one the browser has stopped must start
  again before a page request can leave — which is how people arrive from a
  notification or the home-screen icon. `public/sw.js` enables navigation
  preload, so the browser sends the page request while the worker wakes, and
  registers static routes that send every request that is not a page load
  straight to the network (Chrome 123+; elsewhere the handler's early return
  does the same once awake). Tested in headless Chrome, upgrading from the old
  worker in place: one request per navigation, carrying the preload header;
  29 of 29 subresources routed past the worker; redirects and the offline page
  intact. On a desktop the worker started in about 2ms — the gain is on phones.
- **The buckets enforce the upload rules** (migration 0068). The 5 MB and
  images-only limits lived only in the browser, so the storage API — which any
  signed-in session can call directly — accepted any file type up to the
  project-wide 50 MB into public buckets served from our egress. Both buckets
  now hold the same limits as the UI, so nothing the UI allows is refused.

## Chrome and navigation

The frame was redrawn on 2026-10-07 with one question: what does a person
navigate *by*? Nextdoor is the model — not its features, its restraint.

- **Six places, one action.** The rail is People around, Events, Offers,
  Projects, Local Faves, Explore — the initials spell P·E·O·P·L·E, the
  product's name made visible, and it stays — and a single "Post" button.
  The two coloured buttons and six small links that used to fill most of a
  screen before any content are gone.
- **Everything about you lives under your face.** Analytics, the year in
  review, settings, help, inviting, privacy and your clan are in the avatar
  menu, grouped. The top bar is search plus the two things that
  are about you — notifications and that avatar. The admin city picker moved
  to `/admin`, which is where an admin is when they want it.
- **One post button, five doors.** `PostChooser` is the one full-screen
  choice of what you are bringing (do something, a favor, an event, an
  offer, a thought). The rail's button, the composer's prompt and the phone's
  centre button all open the same one. Each door walks the logo's gradient.
- **Phones get a bottom bar** (`MobileNav`): four places and the post button
  where a thumb reaches. The header is the mark, the bell and the avatar.
  The map comes *after* the content on a phone, not before it.
- **One colour for every primary button** (see `src/lib/brand.ts`): the
  mark's teal at AA. A site with six button colours has no primary action.
- **Sorting is one control, not a row of chips.** `SortSelect` on every
  list; a community picker only when you belong to more than one.
- **The home feed is a feed.** Managing communities moved to Communities,
  small help to its own page (`/asks`), and the cards lost their
  category-coloured edges and shadows. Events open on what is coming up, not
  on an empty list of your own.

## The coach

Someone who starts something here should never have to work out what to do
next; the product should say, from what it already knows. Migration 0080 and
`src/lib/coach.ts`.

- **The database gathers numbers; the code decides what they mean.**
  `coach_project_row(p_id)` (SECURITY DEFINER, callable by nobody directly)
  collects one project's facts — join requests waiting, help waiting to be
  confirmed, stars and views this week against last, team size, the next
  event with its jobs and open spots, the last event and whether it has had
  an update since, days since anything happened. `my_coach()` returns those
  rows for the caller's own projects plus the events they are going to in the
  next three days and the open job spots near them; `project_coach(p_id)`
  returns one row only if `can_steward`, and `project_detail` carries it as
  `coach`. It is a count, never a name: a founder sees "2 neighbors want to
  join", not who, until they open the request.
- **Rules, ranked.** `projectSteps()` turns a row into steps with a weight: a
  waiting join request (100) and help waiting to be confirmed (95) beat an
  event within three days with open spots (85), which beats publishing an
  unpublished event (72 — open spots are not raised for an event nobody can
  see yet), giving a starred or staffed project a date (65), writing the
  update after an event (62), naming jobs for a date (58), sharing a project
  nobody saw this week (48), a photo or a fuller description for one people
  look at but don't star (44, 42), a project quiet for ten days (40) and the
  gardener's nudge (36). `nextSteps()` keeps at most two per project so one
  busy project cannot crowd out another, then adds the events the person is
  going to and, for someone running nothing, the open spots near them and the
  playbooks.
- **Four surfaces, one set of rules.** The home feed shows the top three
  ("Your next steps"); a steward's project page shows "How it's going"
  (milestones as a bar in the brand gradient, the week's line, the next three
  steps); `/analytics` shows them all with a this-week line per project; and
  on Mondays `/api/weekly-insights` writes one `insight` notification per
  real account that runs something (`insight_recipients()`: never demo or
  test accounts, never twice in six days) using `weekSummary()` — "Your week
  on “Repair café”: 14 views (+6 on last week) · 2 new stars. Next: 2
  neighbors want to join it." The notification comes from the same function
  as the pages, so it cannot disagree with what the person sees on tapping it.
- **Every step lands somewhere specific.** Steps link to anchors on the
  project page (`#requests`, `#contributions`, `#updates`, `#events`,
  `#nudge`) or the event page (`#notes`, `#jobs`), and `?plan=1`, `?edit=1`
  and `?update=1` open the matching tool, so the next action is one tap away.

## Printed codes

A QR code on paper cannot be edited; the link inside it can, if it points at
us first. `peoplearound.com/qr/<code>` is looked up in `qr_codes`
(migration 0073) on every scan and the visitor goes wherever the row says
today — aimed from the admin console, no reprint, no deploy. Temporary
redirects only, never cached, http(s) only, and a code nobody made goes to
the front door: the person holding the paper did nothing wrong.

Some codes are a destination in themselves (migration 0081,
`src/app/qr/_hosted`): a page built into the site, dressed in its owner's
colour, with their mark, their ask and their Venmo code — and a button
carrying the link inside that code, because a phone cannot scan its own
screen. Elle's `/qr/1` is the first. The row keeps the last word: a
destination set in the console wins over the page, switching the code off
hides it, and `qr_scan()` counts every scan either way (the smoke test
announces itself by user agent and is left out). Each has its own share
card. Nothing here is indexed — these pages are reached from the paper, not
from a search.

## Events in public

An event is the one thing in this app with a reason to leave it. A flyer on a
lamppost is useless if the link on it asks for a password, so a steward can
publish one event at a time: `/e/<code>` is then readable by anyone, with a QR
code (drawn as vector on the server, so it prints sharp at any size), a
one-page poster, a calendar file and a share card for group chats.

What publishing exposes is deliberately thin, and it is the same rule as the
city pages: **counts, never names**. `public_event()` returns what, when,
where, whose project, how many are coming, and which jobs still need someone.
It takes a share code rather than an id — eight characters from a crypto
source, with no look-alike letters — so nothing can be enumerated, and an
event nobody published has no code at all.

Three details worth keeping:

- **"I'm in" is a form, not a link.** Next prefetches links, so an anchor
  would RSVP people for having scrolled past the button. The route answers
  POST only; a GET gets 405.
- **The newcomer is carried through.** Pressing it signed-out lands on
  sign-up with `next` set to that event, which the confirm route already
  honoured, so the person who scanned a poster ends up back on the event
  rather than on a generic home page. `next` is validated as an internal path
  in both the form and the action — a sign-in form that redirects anywhere is
  a phisher's favourite shape.
- **Unpublishing retires the code.** Anything already printed stops working,
  and publishing again issues a different one. The button says so.

Volunteering hangs off the same event (0076). Jobs carry how many people they
take, and the capacity is enforced by a trigger rather than by the interface,
so two people tapping the last slot cannot both get it. Attendance is the
organizer's own note, readable only by them and the person it is about, and it
never becomes a contribution: help stays something people log themselves and a
neighbor confirms (see "No self-approval" above), and a tick box would have
been a back door around that.

## Project flyers

The event chain above, done for the project itself (migration 0082). A
steward opens `/projects/<id>/flyer` — the flyer studio — and three things
happen in order: the project is published (a share code; `/p/<code>` is
then a page anyone can open, with the project's own QR code and share
card), the assistant writes the flyer's words, and the sheet prints.

- **The assistant writes from facts, never about people.** `writeFlyerCopy()`
  (src/lib/flyer.ts) is handed the project's title, description, category,
  community, its next three events, its open jobs and two counts, plus a
  note from the steward — and returns a headline, a subline, a few
  sentences, three bullets and a call to action, each with a length limit
  the database also enforces. The system prompt forbids inventing a date, a
  place or a number. Same providers and the same daily credit as idea
  shaping (src/lib/ai.ts). With no provider configured, the draft is the
  project's own words, so the studio works everywhere.
- **The words are the steward's.** They are stored once in `project_flyers`
  and edited in place; a hand edit clears the model's name from the row
  because it is theirs now. The public page uses the same headline and
  subline, so the lamppost and the chat say the same thing.
- **One sheet, one markup.** `Flyer` (src/components/Flyer.tsx) sizes
  everything in container-query units, so the same component is the
  thumbnail, the preview and the printed A4 page. The code is vector, in the
  flyer's own ink, with error correction Q for the rain.
- **Publishing is a steward's call, in the database.** `set_project_sharing()`
  checks `can_steward()` itself, because the projects table's update policy
  is founders-only and a co-organizer should still be able to put up a
  flyer. Unpublishing retires the code, like events.
- **"Count me in" is a hand-off, not a link to the login page.** The login
  page shows its form to everyone, so `/p/<code>/join` sends a signed-in
  visitor straight to the project and anyone else to sign-up with the
  project as the place to come back to. It only redirects, so a GET is safe.
- **Long copy shrinks, it is never cut.** A sheet does not scroll: the text
  block measures itself and steps its type down, letting a photo give up
  height first. The longest flyer the database allows still fits one page.
- **The coach counts it.** "Promoted" now means a published event, a public
  page or a flyer, and a project with a date, three stars or a teammate and
  no flyer is told to make one.

## Sparks, Ask and Credits

Three features for the first minute, the search box and the last day
(migration 0083). None of them added a button to the frame.

- **Spark** (`src/lib/spark.ts`, `/spark/<token>`). One sentence becomes a
  whole proposed project: story, first get-together, jobs, flyer, message.
  It works signed out, because a stranger should see their own idea built
  before being asked for an account, and because an organizer can be sent
  their page instead of pitched it (docs/GETTING_TO_THREE.md). Nothing is
  published until someone presses "Keep it"; `claim_spark()` then creates
  everything in one transaction, as them, and the first to keep it owns it.
  The table has no policies at all: the server reads it by random token.
  Strangers spend our money here, so `reserve_spark()` takes the slot before
  the assistant is called: 5 a day per address, 200 a day for all strangers,
  20 a day per member. The flyer's code points at the spark and follows it to
  the project's public page once that is published.
- **Ask** (`/api/ask`). Three words or more in the search bar are treated as
  a wish. The assistant sees only what row-level security lets this person
  see, with no names, and answers with ids from that list, each checked. It
  is a POST the page makes once per tab, so a prefetch or a reload never
  costs anything (40 a day, `consume_ask_credit`). When nothing fits, the
  wish is already one sentence, and a spark box is waiting with it.
- **Credits** (`/projects/<id>/credits`). Finishing a project rolls its
  credits: the team, and every confirmed deed beside the name of who did it,
  in the order it happened. Read as the viewer, so names appear only to
  people who could already see them on the project page.

## Security & privacy posture

- Auth via Supabase Auth (email/magic-link today; phone + verified neighborhood later).
- **`profiles` is column-granted, not just row-scoped** (migration 0050). The update policy from 0001 said "you may edit your own row" and nothing about which fields, and Supabase's default table-wide grant was never narrowed — so `is_admin`, added later in 0025, sat inside a row its owner could write. One line in a browser console with the public anon key promoted any account to operator, which is the whole service-role console: invite by email from our auth domain, read every neighbor's activity, delete any project, and spend the paid provider quota (0040 also exempts admins from every rate cap). Verified end to end, then closed by revoking blanket UPDATE/INSERT from `authenticated` and granting back only the columns a person edits about themselves. The app-layer admin check was never the weak point and could never have been the fix: no server-side verification helps when the client can write the flag the server reads. Column grants fail closed for columns added later, which a trigger pinning one named column would not.
- **Background workers back off when they die** (migration 0051). Both queues leased work but advanced the schedule only in the *finish* write, so any invocation killed mid-run — a `maxDuration` timeout, a deploy — left its row still due. Ten minutes later the same row was claimed again, forever: roughly 864 requests a day at one stranger's website, or a paid search re-spent every ten minutes. The claim now writes the retry time before the work starts, and success pulls it back to the normal cadence. The crawler additionally stops following detail links once its wall-clock budget is spent, so it finishes and saves rather than being killed.
- **HTTP response headers** (`next.config.ts`): the site shipped with only HSTS. Now also `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy` (camera/microphone/payment off, geolocation kept for "locate me"), and `Referrer-Policy: strict-origin-when-cross-origin`. That last one matters most here: private conversations are addressed as `/chats?c=<uuid>`, and without a policy the full URL travels to every third party the page loads — map tiles, photos — as a `Referer`. Sending only the origin closes that while still giving Mapbox the origin its URL restrictions need.
- **Content Security Policy** (`src/lib/csp.ts`, minted per request in the proxy): nonce-based with `'strict-dynamic'`, not `'unsafe-inline'` — a policy that allows inline script stops approximately nothing, since injecting inline script is the point of XSS. Next stamps the per-request nonce onto every framework and page script automatically; the one hand-written tag (Turnstile) carries it explicitly. `style-src` deliberately keeps `'unsafe-inline'`: a nonce cannot authorise a style *attribute*, and adding one would make browsers ignore `'unsafe-inline'` and silently break every `style={{…}}` in the app. Injected CSS is a far weaker vector than injected script, so it is a trade, not an oversight. **Currently `Content-Security-Policy-Report-Only`** — a wrong policy does not degrade, it blanks the page, so violations are collected first at `/api/csp-report` (size-capped, rate-capped, logs only, always answers 204). Flip to enforcing with `CSP_ENFORCE=1` once reports stay quiet.
- **Endpoints that must answer a stranger.** The proxy redirects any session-less request to `/login`, which silently broke four things that are fetched with no session by something that cannot follow a redirect: `sw.js` (the browser refuses a service worker behind a redirect, so registration failed for every logged-out visitor), `manifest.webmanifest` (so "install this app" never appeared on the one page a new visitor sees), `robots.txt` and `sitemap.xml` (crawlers got a redirect on a site that deliberately publishes city pages). All four are now excluded from the proxy matcher, and `/offline` is an explicit public route — a fallback that redirects is not a fallback.
- **Outbound crawling** (`src/lib/city-events/safe-fetch.ts`) is the only place the server fetches a URL it did not hard-code, so it is treated as hostile: HTTPS only; DNS resolved up front and every returned address checked to be public unicast (blocking loopback, private ranges, link-local and cloud metadata at `169.254.169.254`); the connection then **pinned to the validated IP** with `Host` and TLS servername preserved, which is what defeats DNS rebinding between the check and the request; redirects limited to three and same-origin only, each hop re-validated; 1 MB body cap; 10 s socket timeout inside a 15 s deadline. Discovered calendar sites are stored `enabled = false` and are never fetched until an admin approves them, and `robots.txt` and its crawl-delay are honoured.
- **Cron endpoints** (`/api/digest`, `/api/gardener`, `/api/push`, `/api/import-city-events`, `/api/crawl-city-events`, `/api/welcome-neighbors`) all require `Authorization: Bearer $CRON_SECRET` and return 401 without it — otherwise anyone could trigger mass email, push sends or paid API spend. Every `/admin` server action independently re-verifies `profiles.is_admin` from the session *before* the service-role client is created, so the privileged client cannot be obtained by calling an action directly.
- RLS is the primary enforcement layer for scoping and anti-tamper; server-side logic holds privileged write paths.
- The Claude API key lives server-side only (`ANTHROPIC_API_KEY`); the shape-idea endpoint requires an authenticated session.
- Server-only secrets: `SUPABASE_SERVICE_ROLE_KEY` (admin client in `src/lib/supabase/admin.ts`, guarded by `server-only`), `RESEND_API_KEY` + `ALERT_FROM`/`ALERT_EMAIL` (ops alerts from the verified `peoplearound.com` domain), `UNSPLASH_ACCESS_KEY` (free tier, 50 API calls/hour — the limit counts *calls*, not photos, so we fetch Unsplash's per-page maximum of 30 in one request and cache them; `scripts/warm-stock-photos.mjs` pre-warms all 13 category searches so no neighbor waits on a live call. Only metadata is stored — the images stay hotlinked to Unsplash's CDN, which their API guidelines require. — the wizard's cover-photo step offers 3 real, keyword-searched stock photos alongside upload; `/api/unsplash-photos` and its `/track` download-tracking ping, required by Unsplash's API guidelines whenever a returned photo is actually used, keep the key server-side; unset means the picker hides itself rather than erroring).
- Visitor coordinates are used transiently (neighborhood lookup, one-time geocode); IPs are only ever stored as salted SHA-256 hashes in the frontier request log.
- **Per-user abuse caps** (migration 0017, DB-trigger enforced so accounts can't route around them): projects 10/day · communities 3/day (+`created_by` attribution) · conversations 20/day · messages 200/hour · AI idea-shaping 20/day (`consume_ai_credit()`; the shape-idea route returns 429 past the cap — every call costs Claude API money). Operator SQL and service-role paths are exempt — and since 0040, so are **admins**: `assert_rate` returns early for `profiles.is_admin`, which covers every capped table at once (they all funnel through it) plus any cap added later. `consume_ai_credit` and the 0038 door check carry the same exemption so enforcement and the UI never disagree. Admin actions are not logged at all, so seeding a demo doesn't fill the operator's own history.
- **Community moderation** (migration 0019): any neighbor can flag a project once (`project_flags`, RLS: own rows only, never your own project, capped at 10 flags/day). At **3 distinct flaggers** the server emails ops via `flag_review()` (service-role only) so a human community admin reviews it. **Nothing is auto-hidden** — removal is always a human decision, per "failure is invisible, dignity first."
- **Sign-up CAPTCHA** (Cloudflare Turnstile) is wired end to end — login forms render the widget when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set, server actions forward the token, and `scripts/configure-captcha.mjs` enables verification in Supabase auth once `TURNSTILE_SECRET_KEY` exists.
- No monetization data paths exist in MVP (no marketplace, no checkout, no advertiser pipelines).
- Photos and user content will live in Supabase Storage, access-scoped to neighborhood.

## Safety: report, block, terms (0084)

- **Blocking is row-level security.** Restrictive policies on projects, offers, updates and messages hide what a blocked person wrote; messages, new chats and join requests are refused in both directions. No page has to remember it.
- **Reports** go in through `report_content()` (it copies the words as they were), ring the bell of every admin, and are decided in `/admin` (`Reports.tsx`, `reportActions.ts`). Only the app has report and block buttons so far; the website keeps its project flag.
- **Terms** live at `/terms` (18+). The app records agreement in `terms_acceptances`; change `VERSION` there and `TERMS_VERSION` in the app together.
- **Deleting an account** always goes through `src/lib/delete-person.ts`, which empties the person's storage folders before the rows cascade. `/delete-account` is public because Google Play requires it.
- **API routes the app calls** (`/api/ask`, `/api/spark`, `/api/shape-idea`, `/api/delete-account`) identify the caller with `src/lib/supabase/caller.ts` and are listed as public in the proxy; each answers 401 itself.
- **Emailed links and the two addresses.** The auth service's Site URL is still `peoplearound-webapp.vercel.app`, and it rewrites any return address it does not recognise to that. So a link asked for on peoplearound.com comes back to the other address, where the browser's half of the handshake (a cookie) does not exist. The proxy hands such a code to `SITE_URL` (only when this address has no handshake cookie of its own), and `/auth/confirm` falls back on the `pa-next` cookie for where to go. Adding `https://www.peoplearound.com/**` to the auth redirect list and making it the Site URL would make both unnecessary; they are harmless after.
- **Passwords.** `/reset-password` (public) emails a link that lands on `/settings/password`. This is also how someone who only ever used the emailed sign-in link gets a password for the app.
