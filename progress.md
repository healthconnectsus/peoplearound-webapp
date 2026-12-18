# Progress

A running log of every commit. Newest first.

Each entry: `### <date> — <message>` followed by what changed. New entries are
added automatically by `npm run ship` (see `scripts/ship.mjs`).

<!-- New entries go directly below this line. -->

### 2026-12-18 — Emailed sign-in and confirmation links work on peoplearound.com: a link that comes back to the old vercel.app address is handed to the real one, and the site remembers where the person was going. New: set or reset a password (/reset-password, /settings/password), which the app needs. A confirmation opened from the app's email is acknowledged on the front page

- `docs/ARCHITECTURE.md`
- `scripts/smoke.mjs`
- `src/app/auth/confirm/route.ts`
- `src/app/login/Confirmed.tsx`
- `src/app/login/actions.ts`
- `src/app/login/page.tsx`
- `src/app/reset-password/actions.ts`
- `src/app/reset-password/page.tsx`
- `src/app/settings/password/actions.ts`
- `src/app/settings/password/page.tsx`
- `src/lib/supabase/proxy.ts`


### 2026-12-18 — Safety for the app and the site: report anything, block anyone (enforced in the database, so the website honors it too), terms with child-safety rules, a public account-deletion page, and a report queue in admin. Deleting an account now also removes its photos from storage. The app can call Ask and Spark with its own session. Migration 0084

- `docs/ARCHITECTURE.md`
- `scripts/smoke.mjs`
- `src/app/admin/Reports.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/reportActions.ts`
- `src/app/api/ask/route.ts`
- `src/app/api/delete-account/route.ts`
- `src/app/api/shape-idea/route.ts`
- `src/app/api/spark/route.ts`
- `src/app/delete-account/page.tsx`
- `src/app/login/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/profile/actions.ts`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/app/spark/actions.ts`
- `src/app/terms/page.tsx`
- `src/lib/delete-person.ts`
- `src/lib/spark-light.ts`
- `src/lib/supabase/caller.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0084_safety.sql`


### 2026-12-16 — Spark, Ask and Credits: type one sentence, even signed out, and get a whole proposed project back (story, first day, jobs, flyer, message) that one tap makes real or a link hands to an organizer; the search bar answers plain sentences and says why each result fits; finishing a project rolls its credits. Also: the Post menu now covers the page instead of showing the map through it, search reaches phones, and the email confirm link only ever leads back to this site. Migration 0083

- `docs/ARCHITECTURE.md`
- `scripts/smoke.mjs`
- `src/app/api/ask/route.ts`
- `src/app/auth/confirm/route.ts`
- `src/app/explore/AskAnswer.tsx`
- `src/app/explore/page.tsx`
- `src/app/globals.css`
- `src/app/login/page.tsx`
- `src/app/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/projects/[id]/credits/CreditsReel.tsx`
- `src/app/projects/[id]/credits/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/spark/[token]/opengraph-image.tsx`
- `src/app/spark/[token]/page.tsx`
- `src/app/spark/actions.ts`
- `src/components/PostChooser.tsx`
- `src/components/SparkBox.tsx`
- `src/components/TopBar.tsx`
- `src/lib/spark.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0083_sparks.sql`


### 2026-12-11 — Logo v13: the new heart and joined-up lettering, traced to vector from the supplied artwork, with the mark smaller and closer to the words. Navy-charcoal ink (light) / off-white (dark), the heart's navy end lifted on dark pages. Icon and PWA icons rebuilt (heart clear of the tile corners). The site's palette follows the mark: primary #4e7b87 (its slate teal at AA, 4.66:1), navy/slate/sage/lime tokens and gradient, six rail colours sampled along the heart with lifted dark-mode twins, share cards, weekly email, browser-bar colour and the flyers' default look

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/api/digest/route.ts`
- `src/app/e/[code]/opengraph-image.tsx`
- `src/app/globals.css`
- `src/app/icon.svg`
- `src/app/layout.tsx`
- `src/app/manifest.ts`
- `src/app/opengraph-image.tsx`
- `src/app/p/[code]/opengraph-image.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/brand.ts`
- `src/lib/flyer-styles.ts`


### 2026-11-02 — Logo v12: new gradient sampled from the dotted-mark reference - orange #FB9404 through gold and olive to cyan-teal #0DC5C5, left to right (reverses v11.1 and swaps the coral end for cyan); icon and PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-10-22 — docs: add GETTING_TO_THREE outreach reset plan

- `docs/GETTING_TO_THREE.md`
- `docs/MARKETING.md`


### 2026-10-14 — AI flyers with a QR code for any project: a steward opens Flyer & QR code on their project, publishes it (a share code; /p/<code> becomes a page anyone can open, with its own QR image, share card and a Count me in hand-off), has the assistant draft the words from the project's own facts — never inventing dates, places or numbers — edits them, picks one of four looks and prints one A4 sheet whose code opens that page. The sheet fits itself: long copy steps its type down and a photo gives up height first, so nothing is cut. Migration 0082 (project share codes, project_flyers, public_project, flyer_page, set_project_sharing, coach facts); the coach now suggests a flyer and counts one as Promoted

- `docs/ARCHITECTURE.md`
- `scripts/smoke.mjs`
- `src/app/p/[code]/join/route.ts`
- `src/app/p/[code]/opengraph-image.tsx`
- `src/app/p/[code]/page.tsx`
- `src/app/p/[code]/qr/route.ts`
- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/flyer/FlyerStudio.tsx`
- `src/app/projects/[id]/flyer/flyerActions.ts`
- `src/app/projects/[id]/flyer/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/Flyer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/lib/ai.ts`
- `src/lib/coach.ts`
- `src/lib/flyer-copy.ts`
- `src/lib/flyer-styles.ts`
- `src/lib/flyer.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0082_project_flyers.sql`


### 2026-10-11 — Elle's page says what the money is for: her choir's trip to Hawaii in March — a line above the headline, the ask rewritten around it, and the same line on the share card

- `src/app/qr/[slug]/opengraph-image.tsx`
- `src/app/qr/_hosted/Fundraiser.tsx`
- `src/app/qr/_hosted/pages.ts`


### 2026-10-10 — Elle's printed code is a page now: /qr/1 shows her mark, her ask and her Venmo code — with a button carrying the link inside that code, because a phone cannot scan its own screen — and any printed code can be a page of its own (src/app/qr/_hosted, migration 0081). Codes are resolved in the proxy so a redirect is a real 307 (inside a page it became a meta tag in a 200 once the root loading boundary streamed); the page itself is static; every scan is counted, the smoke test's no longer; each hosted page has its own share card; the install banner stays off these pages

- `docs/ARCHITECTURE.md`
- `next.config.ts`
- `scripts/smoke.mjs`
- `src/app/admin/QrCodes.tsx`
- `src/app/qr/[slug]/opengraph-image.tsx`
- `src/app/qr/[slug]/page.tsx`
- `src/app/qr/[slug]/route.ts`
- `src/app/qr/_hosted/Fundraiser.tsx`
- `src/app/qr/_hosted/elle/logo-og.png`
- `src/app/qr/_hosted/elle/logo.webp`
- `src/app/qr/_hosted/elle/venmo.png`
- `src/app/qr/_hosted/pages.ts`
- `src/app/qr/_hosted/slugs.ts`
- `src/components/InstallPrompt.tsx`
- `src/lib/qr.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0081_qr_scan.sql`


### 2026-10-09 — The rail spells P·E·O·P·L·E again (People around, Events, Offers, Projects, Local Faves, Explore — kept by request; Local Faves leaves the avatar menu), and a coach that says what to do next: a Your next steps card on home, How it's going with milestones and the week's numbers on a steward's project page, What to do next plus a this-week line per project on Analytics, and a Monday insight notification for real accounts that run something — all from one ranked rule set (src/lib/coach.ts) over one scoped read (migration 0080: my_coach, project_coach, insight_recipients, project_detail.coach; counts, never names)

- `docs/ARCHITECTURE.md`
- `src/app/analytics/page.tsx`
- `src/app/api/weekly-insights/route.ts`
- `src/app/events/[id]/page.tsx`
- `src/app/people/page.tsx`
- `src/app/projects/[id]/CoachPanel.tsx`
- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/MobileNav.tsx`
- `src/components/NextSteps.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBarIcons.tsx`
- `src/lib/coach.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0080_coach.sql`
- `vercel.json`


### 2026-10-07 — Choosing your home community lives on Communities now (Make it home beside Leave, a Home tag on the current one) — it had only existed in the feed block that moved; query budgets tightened to the new counts (/people 20, /asks 10)

- `scripts/budget.mjs`
- `src/app/explore/page.tsx`


### 2026-10-07 — The chrome, simplified the way Nextdoor is: five places and one Post button in the rail (the P·E·O·P·L·E acrostic, two coloured buttons and six small links are gone), everything about you under your avatar, a top bar that is search plus notifications plus you, a bottom bar on phones with the post button where a thumb reaches, one PostChooser behind every post button, one sort control instead of a row of chips, a feed that is a feed (community management lives on Communities, small help on its own /asks page, cards lose their category-coloured edges), events opening on what is coming up rather than an empty Mine, and the map after the content on a phone. Seeded events now sit at daytime hours

- `docs/ARCHITECTURE.md`
- `scripts/budget.mjs`
- `scripts/city-seed.sql`
- `scripts/generate-city-seed.mjs`
- `scripts/smoke.mjs`
- `src/app/admin/page.tsx`
- `src/app/asks/page.tsx`
- `src/app/events/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/people/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/MapShell.tsx`
- `src/components/MobileNav.tsx`
- `src/components/PostChooser.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/lib/eventSort.ts`


### 2026-10-07 — The site wears the v11.1 logo: every primary button is one teal (#008282, the marks

- `scripts/city-seed.sql`
- `scripts/generate-city-seed.mjs`
- `src/app/api/digest/route.ts`
- `src/app/e/[code]/opengraph-image.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/manifest.ts`
- `src/app/opengraph-image.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/FeedComposer.tsx`
- `src/lib/brand.ts`


### 2026-10-06 — shape-idea joins the proxy's list of routes that check their own bearer token - without it the app's call was answered with a redirect to the login page, a 200 with HTML in it

- `src/lib/supabase/proxy.ts`


### 2026-10-06 — shape-idea accepts a bearer token: the mobile app has no cookie jar, so it sends its Supabase access token as Authorization: Bearer and the route reads the database as that person under the same RLS, charging the daily AI credit to the right account

- `src/app/api/shape-idea/route.ts`


### 2026-10-05 — Logo: declare intrinsic width/height on the SVGs alongside the viewBox - without them a browser can rasterise an SVG in an img tag at a default size and scale it, which reads as slight pixelation in the sidebar

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-10-05 — Logo v11.1: invert the gradient direction (deep teal #0E9090 on the left through green, gold and orange to watermelon #F26D5F on the right, matching the mug) and move the app icon to a white tile; PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-10-05 — Logo v11: flip the gradient to warm-left, cool-right and push both ends - watermelon/grapefruit #F26D5F through orange, gold and green to deep teal #0E9090; horizontal as before; icon and PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-10-05 — Logo v10: give the PA mark the mug's gradient - teal #2DBEA6 through green and gold to orange #EC883C, sampled from the reference photo's hue walk (170 to 26 degrees) and normalised for the mug's shading; horizontal across the mark, wordmark unchanged; icon and PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-10-05 — Events can repeat (migration 0079): copy one forward every week, fortnight or month, up to twelve times, carrying the time, place, words and jobs but nobody who took them. Each copy is an ordinary event that can move or be called off on its own, and starts unpublished — a share code belongs to the poster it was printed for

- `src/app/events/[id]/page.tsx`
- `src/app/events/actions.ts`
- `supabase/migrations/0079_repeat_an_event.sql`


### 2026-10-05 — Events can be called off rather than only deleted (migration 0078): the event keeps its page and says plainly that it is off and why, everyone coming or down for a job is told at once, the poster QR lands on the truth instead of nothing, no reminder goes out, it leaves the feed, and nobody can newly say they are coming — and it can be put back on

- `src/app/e/[code]/page.tsx`
- `src/app/events/[id]/page.tsx`
- `src/app/events/actions.ts`
- `src/app/events/page.tsx`
- `src/lib/events.ts`
- `supabase/migrations/0078_cancel_an_event.sql`


### 2026-10-05 — A run sheet for the clipboard (/events/<id>/sheet, stewards only): the jobs with the names against them and everyone expected with a box to tick, printed on one page. Help Center explains publishing, QR posters, jobs and the day itself; ARCHITECTURE records what publishing exposes and why "I am in" is a form rather than a link

- `docs/ARCHITECTURE.md`
- `src/app/events/[id]/page.tsx`
- `src/app/events/[id]/sheet/page.tsx`
- `src/app/help/page.tsx`


### 2026-10-05 — Smaller things around events: planning one now lands on its own page (where publishing and listing jobs live), the events list shows when a job still needs someone, the share card offers WhatsApp, a text message or email, and a place gets a directions link. sortEventsForTab is generic so embedded extras survive it

- `src/app/events/[id]/page.tsx`
- `src/app/events/page.tsx`
- `src/app/projects/actions.ts`
- `src/lib/eventSort.ts`


### 2026-10-05 — Fix: /api/push was never reachable — the proxy answered Vercel Cron with a redirect to the login page every ten minutes, so no web push has ever been delivered; it is now in the list of routes that carry their own bearer check. Plus: a reminder the day before an event to everyone coming or down for a job (migration 0077, daily cron, once per person per event), and a note an organizer can send to everyone coming — capped at one every ten minutes, reaching the people who signed up from a poster and are in no group chat

- `src/app/api/event-reminders/route.ts`
- `src/app/events/[id]/page.tsx`
- `src/app/events/actions.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0077_event_reminders_and_notes.sql`
- `vercel.json`


### 2026-10-05 — Volunteers: an event can list the jobs it needs — a name, how many people, a line of detail — and any neighbor can take one (which also says they are coming). A job cannot be oversubscribed: the database refuses the signup that would overfill it, so two people tapping the last slot cannot both get it. Organizers get a run sheet to tick people off on the day, readable only by them and the person it is about, and the public page asks passers-by for exactly the help still missing

- `src/app/e/[code]/page.tsx`
- `src/app/events/[id]/page.tsx`
- `src/app/events/actions.ts`
- `src/lib/events.ts`
- `supabase/migrations/0076_event_volunteers.sql`


### 2026-10-05 — Events can be put on a lamppost: an event now has its own page (/events/<id>) with who is coming and, for whoever runs it, the controls to correct it and publish it; publishing gives /e/<code> that anyone can read without an account, a QR code drawn as vector for printing, a one-sheet poster, a calendar file and a share card for group chats — and pressing "I am in" from a poster carries the newcomer through sign-up back to that same event

- `package-lock.json`
- `package.json`
- `src/app/e/[code]/ics/route.ts`
- `src/app/e/[code]/join/route.ts`
- `src/app/e/[code]/opengraph-image.tsx`
- `src/app/e/[code]/page.tsx`
- `src/app/e/[code]/qr/route.ts`
- `src/app/events/[id]/page.tsx`
- `src/app/events/[id]/poster/PrintButton.tsx`
- `src/app/events/[id]/poster/page.tsx`
- `src/app/events/actions.ts`
- `src/app/events/page.tsx`
- `src/app/login/actions.ts`
- `src/app/login/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/robots.ts`
- `src/components/CopyButton.tsx`
- `src/lib/events.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0074_event_sharing.sql`
- `supabase/migrations/0075_event_page.sql`


### 2026-10-05 — QR codes: /qr/<code> resolves a printed code to wherever the admin console currently points it (migration 0073) — the paper never has to change. The first is /qr/1 for Elle, with no destination yet, so scans land on the front door until one is set; redirects are temporary and never cached, destinations are http(s) only, crawlers are kept out, and the outreach lead list is gitignored so ship cannot publish it

- `.gitignore`
- `src/app/admin/QrCodes.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/qrActions.ts`
- `src/app/qr/[slug]/route.ts`
- `src/app/robots.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0073_qr_codes.sql`


### 2026-09-21 — Admin: real users per community on Explore, and a users section on Analytics — totals, new this year/month/week, active users, weekly real sign-ups, where people are arriving, how they arrived and how far they got; a real user is an account that has signed in at least once (migration 0072), because 217 of 222 accounts are demo fixtures or sign-ups that never signed in

- `src/app/analytics/UserGrowth.tsx`
- `src/app/analytics/page.tsx`
- `src/app/analytics/parts.tsx`
- `src/app/explore/page.tsx`
- `src/lib/adminStats.ts`
- `supabase/migrations/0072_admin_user_analytics.sql`


### 2026-09-21 — Docs: the performance posture records this pass — chains of requests, pins from rows in hand, static public pages, browser caching for public images, the service worker, bucket-enforced upload limits; query budgets tightened to the new counts

- `docs/ARCHITECTURE.md`
- `scripts/budget.mjs`


### 2026-09-21 — Speed: four pages stop waiting on a second round trip — /events, /ideas and /faves draw their map pins from rows they already hold instead of fetching the same projects again (migration 0071 gives top_faves its coordinates), /analytics sends everything not about your ideas alongside them, /recap and /events take your neighborhood and communities from the frame instead of asking again

- `src/app/analytics/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/recap/page.tsx`
- `src/lib/mapPins.ts`
- `supabase/migrations/0071_top_faves_coordinates.sql`


### 2026-09-21 — Speed: /explore asks for everything in one wave instead of two (nothing in the second needed the first), takes your communities from the frame instead of a query of its own, and runs the two onboarding-nudge counts only for accounts young enough to be shown the nudge

- `src/app/explore/page.tsx`


### 2026-09-21 — Speed: /people stops waiting on a request whose only job was to hand the database back its own project ids (migration 0070, feed_material_for_communities); everything on the page that depends on nothing starts at once instead of in waves; the profile query budget tightened from 32 to 8 statements

- `scripts/budget.mjs`
- `src/app/people/page.tsx`
- `src/lib/feed.ts`
- `supabase/migrations/0070_feed_for_communities.sql`


### 2026-09-21 — Speed: the profile page reads everything it shows in one request (migration 0069, profile_page) instead of about thirteen in two waves; your events are read directly instead of being picked out of the 100 earliest on the site, which would have started dropping them past a hundred events

- `src/app/profile/page.tsx`
- `src/lib/badges.ts`
- `src/lib/reputation.ts`
- `supabase/migrations/0069_profile_page.sql`


### 2026-09-21 — Cost and speed: the storage buckets themselves now refuse anything but images up to 5 MB (the limit only lived in the browser); neighbor avatars, faces and demo photos are cached for a week instead of re-checked on every page load; the service worker stops delaying page loads (navigation preload) and stops standing in front of scripts, images and data (static routes); three unused 420 KB contact sheets removed

- `next.config.ts`
- `public/faces/people1.webp`
- `public/faces/people2.webp`
- `public/faces/people3.webp`
- `public/sw.js`
- `scripts/ship.mjs`
- `supabase/migrations/0068_storage_upload_limits.sql`


### 2026-09-21 — Bandwidth: card photos become lazy images instead of eager CSS backgrounds, avatars upload at 512px instead of 1600 for a face never drawn above 96px, chats stop fetching every profile column for three fields

- `src/app/chats/page.tsx`
- `src/app/people/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/components/ProjectHero.tsx`
- `src/lib/image.ts`


### 2026-09-21 — Fix: the proxy redirected AVIF images to the login page — the hero's best encoding was unreachable in every browser that prefers it

- `src/proxy.ts`


### 2026-09-21 — Cost: the public city pages are prerendered and served from the CDN instead of rendered per visit; the front door caches its tally for five minutes, drops the Supabase client from its JavaScript, and loads a 130 KB hero instead of 510 KB; realtime and uploads load the client only when used; six unused assets (1 MB) removed

- `public/file.svg`
- `public/globe.svg`
- `public/hero-collage.avif`
- `public/hero-collage.jpg`
- `public/hero-collage.webp`
- `public/logo.png`
- `public/next.svg`
- `public/vercel.svg`
- `public/window.svg`
- `src/app/api/register-location/route.ts`
- `src/app/city/[slug]/page.tsx`
- `src/app/city/page.tsx`
- `src/app/globals.css`
- `src/app/login/AutoLocate.tsx`
- `src/app/login/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/app/sitemap.ts`
- `src/app/start/page.tsx`
- `src/components/LiveRefresh.tsx`
- `src/components/PhotoPicker.tsx`
- `src/lib/supabase/anon.ts`


### 2026-09-20 — A query budget that fails when a page regresses, and the read layer written down in ARCHITECTURE.md

- `docs/ARCHITECTURE.md`
- `package.json`
- `scripts/budget.mjs`


### 2026-09-20 — Speed: index the columns the new read paths filter on — two of them were a full table scan on every page load

- `supabase/migrations/0067_indexes_for_the_hot_paths.sql`


### 2026-09-20 — Speed: a project page is one database read instead of ten (migration 0066), with the reconcile that must precede the contributions still preceding them

- `src/app/projects/[id]/page.tsx`
- `supabase/migrations/0066_project_detail.sql`


### 2026-09-20 — Speed: the neighborhood block on People around is one read instead of four, its community list comes from the frame, and the map pins share the directory call (migration 0065); the crawler and importer poll every 30 minutes instead of every 10

- `src/app/people/page.tsx`
- `src/lib/directory.ts`
- `src/lib/mapPins.ts`
- `supabase/migrations/0065_neighborhood_snapshot.sql`
- `vercel.json`


### 2026-09-20 — Speed: the profile map is built from lists the page already has instead of fetching them again, Local Faves is ranked in Postgres, and stars are counted there too (migrations 0063, 0064)

- `src/app/faves/page.tsx`
- `src/app/profile/page.tsx`
- `src/lib/mapPins.ts`
- `src/lib/shell.ts`
- `supabase/migrations/0063_stars_in_postgres.sql`
- `supabase/migrations/0064_shell_communities_kind.sql`


### 2026-09-20 — Speed: badges derive from one request instead of six, on the three pages that show them, and a community milestone from one instead of three (migration 0062)

- `src/lib/badges.ts`
- `src/lib/milestones.ts`
- `supabase/migrations/0062_badge_material.sql`


### 2026-09-20 — Speed: Explore stops duplicating the feed loader line for line and uses it, and both feed pages get the community directory counted in Postgres instead of reading every membership row (migration 0061)

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`
- `src/lib/directory.ts`
- `supabase/migrations/0061_community_directory.sql`


### 2026-09-20 — Speed: the feed's five reads become one (migration 0060), and the map counts neighbors in Postgres instead of fetching every profile row to count them in Node (migration 0059)

- `src/lib/feed.ts`
- `src/lib/mapPins.ts`
- `supabase/migrations/0059_community_pins.sql`
- `supabase/migrations/0060_feed_material.sql`


### 2026-09-19 — Speed: remember a page you just left in the tab's own memory for 30 seconds, instead of re-rendering it on the server every time you navigate back

- `next.config.ts`


### 2026-09-19 — Docs: the search strategy — where the nine public URLs actually stand, what can and cannot be won at this scale, and the sequence

- `docs/SEO.md`


### 2026-09-19 — SEO: the share card sat behind the login redirect, so no unfurler could ever fetch it

- `src/proxy.ts`


### 2026-09-19 — SEO: demo places leave every page a stranger can read (migration 0058), the front door gets a title, share card, canonicals and structured data, and the sitemap stops advertising a redirect

- `.gitignore`
- `src/app/city/[slug]/page.tsx`
- `src/app/city/page.tsx`
- `src/app/layout.tsx`
- `src/app/login/page.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/privacy/page.tsx`
- `src/app/sitemap.ts`
- `src/app/start/page.tsx`
- `src/components/JsonLd.tsx`
- `supabase/migrations/0058_demo_not_public.sql`


### 2026-09-18 — Speed: bottom-of-page sections stream on their own, connections and people ask in parallel and reuse the frame's profile; record the performance findings in ARCHITECTURE.md

- `docs/ARCHITECTURE.md`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/people/page.tsx`


### 2026-09-18 — Docs: thirty ideas for marketing, development and business development; npm run smoke — a signed-in, stream-aware check of every page against the deployed site

- `docs/IDEAS_2026-09-18.md`
- `package.json`
- `scripts/smoke.mjs`


### 2026-09-18 — Speed: the page frame — profile, rail counts, inbox, map centre, your communities — arrives in one database read instead of twelve (migration 0057); remove the temporary latency probe

- `package-lock.json`
- `package.json`
- `src/app/api/diag-latency/route.ts`
- `src/components/AppShell.tsx`
- `src/components/TopBar.tsx`
- `src/lib/mapPins.ts`
- `src/lib/profile.ts`
- `src/lib/shell.ts`
- `supabase/migrations/0057_shell_state.sql`


### 2026-09-18 — Temporary probe: compare default fetch, a kept-alive pool and HTTP/2 for database reads from inside Vercel

- `package-lock.json`
- `package.json`
- `src/app/api/diag-latency/route.ts`


### 2026-09-18 — Temporary: a bearer-gated probe to time this function's own reads to the database from inside Vercel

- `src/app/api/diag-latency/route.ts`


### 2026-09-18 — Speed: pages ask for everything they need at once — people, events, offers, projects, chats, profile and project pages each collapse three to five queued waits into one; drop the unused Geist Mono font

- `src/app/chats/page.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/globals.css`
- `src/app/ideas/page.tsx`
- `src/app/layout.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/lib/profile.ts`


### 2026-09-18 — Speed: the frame first, the content when it's ready — every signed-in page streams its shell at the first byte and its body behind a skeleton; the sidebar, top bar and map read one memoised profile instead of four

- `src/app/admin/activity/page.tsx`
- `src/app/admin/city/page.tsx`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/chats/page.tsx`
- `src/app/clans/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/loading.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/ContentSkeleton.tsx`
- `src/components/MapShell.tsx`
- `src/components/TopBar.tsx`
- `src/lib/mapPins.ts`
- `src/lib/navCounts.ts`
- `src/lib/profile.ts`


### 2026-09-18 — Speed: verify the session locally against the project's signing key instead of asking the auth server twice per page

- `.gitignore`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/chats/page.tsx`
- `src/app/clans/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/lib/admin.ts`
- `src/lib/auth.ts`
- `src/lib/supabase/claims.ts`
- `src/lib/supabase/proxy.ts`


### 2026-09-11 — Events sort menu: let the label carry the accessible name

- `src/components/SortSelect.tsx`


### 2026-09-11 — Events: sort choices move into a dropdown

- `src/app/events/page.tsx`
- `src/components/SortSelect.tsx`


### 2026-09-11 — Events: a dropdown to narrow the board to one of your communities, for both your teams' events and the local calendars (migration 0056)

- `src/app/events/LocalCalendars.tsx`
- `src/app/events/page.tsx`
- `src/components/CommunityFilter.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0056_event_city_for_community.sql`


### 2026-09-10 — Speed: the project page asked for thirteen things in a queue; ask for them together

- `src/app/projects/[id]/page.tsx`


### 2026-09-10 — Imported calendars: skip administrative notices like tuition deadlines, which nobody attends, without suppressing real events

- `scripts/test-city-events.mjs`
- `src/lib/city-events/crawler.ts`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Docs: record the performance posture and how imported listings keep their source's labels

- `docs/ARCHITECTURE.md`
- `docs/CITY_EVENT_IMPORTS.md`


### 2026-09-10 — Speed: verify the signed-in user once per render instead of four times

- `src/app/people/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/MapShell.tsx`
- `src/components/TopBar.tsx`
- `src/lib/auth.ts`


### 2026-09-10 — When one event arrives twice, keep the copy that says more — the feed carries tags the page does not

- `scripts/test-city-events.mjs`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Imported events keep the labels their source gave them: iCal categories, and the category links a page shows as chips (migration 0055)

- `scripts/test-city-events.mjs`
- `src/app/events/LocalCalendars.tsx`
- `src/lib/city-events/crawler.ts`
- `src/lib/city-events/normalize.ts`
- `supabase/migrations/0055_city_event_tags.sql`


### 2026-09-10 — Speed: count Local Faves in Postgres instead of shipping every star row to the shell on every page load (migration 0054)

- `src/lib/navCounts.ts`
- `supabase/migrations/0054_faves_count.sql`


### 2026-09-10 — Speed: the feed and explore pages queued five and six database round trips one behind another; run them together

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`


### 2026-09-10 — Events: local calendars get their own section again, and event times read as times instead of ISO strings

- `scripts/test-city-events.mjs`
- `src/app/events/LocalCalendars.tsx`
- `src/app/events/page.tsx`
- `src/lib/city-events/crawler.ts`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Crawler: a page listing one event twice no longer fails the whole write; collapse on the upsert key and report what the database actually said

- `src/lib/city-events/crawler.ts`


### 2026-09-10 — Crawler: follow a listing page in its own order, so the five detail pages fetched are the soonest rather than the wordiest

- `scripts/test-city-events.mjs`
- `src/lib/city-events/crawler.ts`


### 2026-09-10 — Crawler: compare the instant an event starts, not the text of it — an iCal feed and a page write the same moment two ways

- `scripts/test-city-events.mjs`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Crawler: one event from a feed and from a page is one row again — dedupe on the instant it starts, not on how each source spells the venue

- `scripts/test-city-events.mjs`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Crawler: use the iCal feed a page advertises, and follow real event links instead of pagination; say plainly when a site blocks us

- `scripts/test-city-events.mjs`
- `src/lib/city-events/crawler.ts`


### 2026-09-10 — Events: Mine leads and is the landing tab; remove the Around your city section; remove Ticketmaster entirely (code, key and rows, migration 0053)

- `.env.example`
- `docs/CITY_EVENT_IMPORTS.md`
- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`
- `scripts/test-city-database.mjs`
- `scripts/test-city-events.mjs`
- `src/app/admin/EventImports.tsx`
- `src/app/admin/adminActions.ts`
- `src/app/events/CityEvents.tsx`
- `src/app/events/page.tsx`
- `src/lib/city-events/importer.ts`
- `src/lib/city-events/normalize.ts`
- `src/lib/eventSort.ts`
- `supabase/migrations/0053_drop_ticketmaster.sql`


### 2026-09-10 — Events board gets tabs: Soon, Just added, Nearby, Popular, Mine

- `src/app/events/page.tsx`
- `src/components/FeedTabs.tsx`
- `src/lib/eventSort.ts`


### 2026-09-10 — Event photos: stewards can show the place people are being invited to (migration 0052)

- `docs/FEATURE_IDEAS.md`
- `src/app/events/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/components/PhotoField.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0052_event_photos.sql`


### 2026-09-10 — Accessibility: Escape closes the Filters, community and profile menus and returns focus to the trigger

- `docs/FEATURE_IDEAS.md`
- `src/components/CommunityFilter.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/TagFilter.tsx`
- `src/components/useOverlay.ts`


### 2026-09-10 — Accessibility: both wizards announce their steps, Escape closes them, focus returns; the map publishes its pins as a list for screen readers

- `docs/FEATURE_IDEAS.md`
- `src/app/asks/AskComposer.tsx`
- `src/app/projects/new/CloseWizard.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/useOverlay.ts`


### 2026-09-10 — Ideas: 42 generated and guardrail-judged, grouped by lens; document the privilege-escalation fix and worker backoff

- `docs/ARCHITECTURE.md`
- `docs/FEATURE_IDEAS.md`
- `docs/IDEAS_2026-09.md`


### 2026-09-10 — Security: any signed-in user could make themselves an admin; lock profiles to column grants. Crashed import/crawl workers now back off instead of looping. City index page.

- `src/app/city/[slug]/page.tsx`
- `src/app/city/page.tsx`
- `src/app/login/page.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/lib/city-events/crawler.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0050_profiles_column_grants.sql`
- `supabase/migrations/0051_claim_backs_off.sql`


### 2026-09-10 — City events: qualify a bare city name from its coordinates before searching, and never accept a social page as a calendar source

- `scripts/test-city-events.mjs`
- `src/lib/city-events/importer.ts`
- `src/lib/city-events/normalize.ts`


### 2026-09-10 — Docs: the eight new tables, the security posture (CSP, headers, crawler SSRF guard, cron auth), and the backlog brought up to what shipped

- `docs/ARCHITECTURE.md`
- `docs/CITY_EVENT_IMPORTS.md`
- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`


### 2026-09-09 — City events: decode HTML entities in imported titles, dedupe on write via the display helper, raise provider timeout to 30s

- `scripts/test-city-events.mjs`
- `src/lib/city-events/crawler.ts`
- `src/lib/city-events/normalize.ts`


### 2026-09-09 — City events: weekly Ticketmaster/SerpApi imports, calendar crawler, clans, admin city view and activity reports; CSP report-only; fix sw.js/manifest/robots being redirected to login

- `.env.example`
- `README.md`
- `docs/CITY_EVENT_IMPORTS.md`
- `package-lock.json`
- `package.json`
- `progress.md`
- `scripts/configure-invite-email.mjs`
- `scripts/test-city-database.mjs`
- `scripts/test-city-events.mjs`
- `src/app/admin/CalendarSources.tsx`
- `src/app/admin/EventImports.tsx`
- `src/app/admin/GrowthTools.tsx`
- `src/app/admin/activity/page.tsx`
- `src/app/admin/adminActions.ts`
- `src/app/admin/city/page.tsx`
- `src/app/admin/cityActions.ts`
- `src/app/admin/page.tsx`
- `src/app/admin/sourceActions.ts`
- `src/app/api/crawl-city-events/route.ts`
- `src/app/api/csp-report/route.ts`
- `src/app/api/import-city-events/route.ts`
- `src/app/api/push/route.ts`
- `src/app/api/welcome-neighbors/route.ts`
- `src/app/clans/actions.ts`
- `src/app/clans/page.tsx`
- `src/app/events/CityEvents.tsx`
- `src/app/events/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/login/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/robots.ts`
- `src/app/settings/page.tsx`
- `src/app/sitemap.ts`
- `src/components/AdminCityPicker.tsx`
- `src/components/AppShell.tsx`
- `src/components/DemoResidents.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/lib/admin.ts`
- `src/lib/city-events/crawler.ts`
- `src/lib/city-events/importer.ts`
- `src/lib/city-events/normalize.ts`
- `src/lib/city-events/safe-fetch.ts`
- `src/lib/csp.ts`
- `src/lib/site.ts`
- `src/lib/supabase/proxy.ts`
- `src/lib/welcome.ts`
- `src/proxy.ts`
- `supabase/migrations/0045_city_event_imports.sql`
- `supabase/migrations/0046_clans_and_city_admin.sql`
- `supabase/migrations/0047_admin_activity.sql`
- `supabase/migrations/0048_welcome_context.sql`
- `supabase/migrations/0049_calendar_crawler.sql`
- `vercel.json`


### 2026-09-09 — City event imports (local implementation; activation pending keys)

- Added city-scoped external listings, weekly refresh queue, automatic city registration, leases, and shared search budgets (migration 0045).
- Added Ticketmaster and current SerpApi Google Search adapters; source-calendar discovery and source links on the Events page.
- Added admin Populate-now controls, per-city settings/status, and authenticated cron worker configuration.
- Added import regression tests and setup documentation in docs/CITY_EVENT_IMPORTS.md. Migration/deployment and live-provider validation remain pending; existing uncommitted CSP work was preserved.

### 2026-09-06 — Small help: brand teal instead of amber; closing the wizard drops ?compose=1 so the rail link reopens it

- `src/app/asks/AskComposer.tsx`
- `src/components/AsksSection.tsx`
- `src/components/FeedComposer.tsx`


### 2026-09-06 — Security: private conversations were readable by any signed-in stranger; add headers; 404/error/loading states and per-page titles

- `next.config.ts`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/asks/page.tsx`
- `src/app/auth/auth-code-error/page.tsx`
- `src/app/chats/actions.ts`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/error.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/layout.tsx`
- `src/app/loading.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/not-found.tsx`
- `src/app/offers/page.tsx`
- `src/app/offline/page.tsx`
- `src/app/people/page.tsx`
- `src/app/playbooks/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `supabase/migrations/0044_private_conversations.sql`


### 2026-09-05 — Feed tabs on Projects and People around; plan an event from /events; offers board before the form

- `src/app/events/PlanEventButton.tsx`
- `src/app/events/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/people/page.tsx`
- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/FeedTabs.tsx`
- `src/lib/feedSort.ts`


### 2026-09-05 — Adapt the palette to the two-tone mark: rails are stops between teal and violet

- `src/app/analytics/page.tsx`
- `src/app/chats/Composer.tsx`
- `src/app/chats/page.tsx`
- `src/app/city/[slug]/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/globals.css`
- `src/app/ideas/page.tsx`
- `src/app/login/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/NewCommunityDialog.tsx`
- `src/app/people/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/BadgeCelebration.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/PushToggle.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TagFilter.tsx`
- `src/lib/brand.ts`


### 2026-09-05 — Backlog: city pages shipped; badge contrast audited and already passing

- `docs/FEATURE_IDEAS.md`


### 2026-09-05 — Public city pages: counts for partners and press, names for nobody

- `src/app/city/[slug]/page.tsx`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0043_public_city_pages.sql`


### 2026-09-05 — Close a real leak: the public teaser exposed neighborhood-scoped titles

- `src/app/login/page.tsx`
- `supabase/migrations/0042_public_ideas_respect_reach.sql`


### 2026-09-05 — Logo v9.1: lighten the wordmark from #2f3138 to #3c404a (12.98:1 to 10.37:1 on white); dark-mode wordmark and the icon tile unchanged

- `public/logo-light.svg`
- `public/logo.svg`


### 2026-09-05 — Logo v9: adopt the two-tone heart concept - teal P #04b495 + violet a #af00f8 with the overlap darkening to #9a16ec at 0.88 opacity, single dark wordmark #2f3138 (#e7e9ee in dark mode); app icon is the two-tone heart on a dark tile so both colours survive on light browser chrome; PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-09-04 — Docs: roadmap and backlog reflect what actually shipped

- `docs/FEATURE_IDEAS.md`
- `docs/ROADMAP.md`


### 2026-09-04 — Accessibility: skip link and a visible focus ring everywhere

- `.claude/launch.json`
- `src/app/globals.css`
- `src/components/AppShell.tsx`


### 2026-09-04 — Download-my-data endpoint and a privacy page that matches the code

- `src/app/api/export-my-data/route.ts`
- `src/app/login/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/profile/page.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/supabase/proxy.ts`


### 2026-09-04 — Accept a Mapbox token pasted as a full URL rather than failing silently

- `src/lib/basemap.ts`


### 2026-09-03 — Logo v8.2: scale the heart to the height of the two words measured without the 'l' ascender (187 to 164 units, 88%), vertically centred on that band and the wordmark pulled in to close the gap

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`


### 2026-09-03 — Logo v8.1: fourth letter back to blue #3b7fda so the two p's sit 45 degrees apart instead of 23; brand.ts People rail synced to the wordmark's teal #04b495 with a dark same-hue label at AA

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/lib/brand.ts`


### 2026-09-03 — Logo v8: new hand-designed export - red heart mark (now fully vector, no raster P), teal first 'p' with a long descender that connects into 'around', grey #5e6a6f wordline; icon is a white heart on a red tile; PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-09-03 — Darken the green so its label can be white

- `src/app/globals.css`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/TagFilter.tsx`
- `src/lib/brand.ts`


### 2026-09-03 — Help buttons join the wordmark green

- `src/lib/brand.ts`


### 2026-09-03 — Green buttons take the wordmark's o: one token, dark ink, deep shade where white is needed

- `src/app/analytics/page.tsx`
- `src/app/chats/Composer.tsx`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/globals.css`
- `src/app/ideas/page.tsx`
- `src/app/login/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/NewCommunityDialog.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/BadgeCelebration.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/PushToggle.tsx`
- `src/components/TagFilter.tsx`


### 2026-09-03 — Palette v7.6: 'o' back to lime #87d400 (Offers) by request; Projects stays blue #3b7fda; brand.ts mark, button and doc follow

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/lib/brand.ts`


### 2026-09-03 — White label on the project blue; favors and small help take #12967f

- `src/components/FeedComposer.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/brand.ts`


### 2026-09-03 — Palette v7.5: 'o' to brand teal #04b495 (Offers) and 'p' to blue #3b7fda (Projects) - keeps a 45-degree hue gap between the adjacent rails; brand.ts marks, dark-label buttons and doc updated to match

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/lib/brand.ts`


### 2026-09-03 — Use the wordmark's exact teal and fuchsia; dark labels keep them legible

- `src/app/invite/CopyLinkButton.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`
- `src/lib/brand.ts`


### 2026-09-03 — Brand hues: project actions take the wordmark's teal P, invite takes the fuchsia E

- `src/app/invite/CopyLinkButton.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-09-03 — Favicon v7.4: mark enlarged to 115% of the tile, bleeding off the edges (clipped to the rounded tile); PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `src/app/icon.svg`
- `src/lib/brand.ts`


### 2026-09-03 — Logo v7.3: one brand neutral - PA mark and 'around' both #4c575c in light mode (matches the favicon tile); dark mode unchanged

- `public/logo-light.svg`
- `public/logo.svg`


### 2026-09-03 — Logo v7.2: two-tone neutrals - PA mark darker (#4c575c), 'around' lighter (#6a767b, kept >=4.5:1); favicon rebuilt as filled slate tile with white heart at 78% (white tile was invisible on light tab bars); PWA icons regenerated

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-09-03 — Logo v7.1: unify light-mode neutrals - PA mark and 'around' both #5e6a6f (was #435055 / #929fa4, the latter only 2.7:1 on white); favicon + PWA icons regenerated; dark mode unchanged

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-09-03 — Signed-out logo: bigger again

- `src/app/login/page.tsx`


### 2026-09-03 — Drop the tagline under the logo; bigger logo on the signed-out page and footer

- `src/app/login/page.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-09-03 — Logo v7: adopt the hand-designed PA heart lockup - traced the raster P to vector (98.7% IoU, no bitmap left), rebuilt light/dark/adaptive SVGs, new favicon + PWA icons from the mark, header sizes bumped for the stacked two-line lockup; old generator marked superseded

- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `scripts/gen-logo.mjs`
- `src/app/icon.svg`
- `src/app/login/page.tsx`
- `src/app/start/page.tsx`
- `src/components/SiteHeader.tsx`


### 2026-08-17 — Basemap config: set a Mapbox token, pick a style by name

- `.env.example`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/lib/basemap.ts`


### 2026-08-17 — Make the tile layer provider-ready: tile size, retina, Mapbox docs

- `.env.example`
- `docs/SCALING.md`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`


### 2026-08-17 — Buttons stop being pills; louder composer prompt; nothing in the chips goes black

- `src/app/admin/page.tsx`
- `src/app/asks/AskComposer.tsx`
- `src/app/connections/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/CopyLinkButton.tsx`
- `src/app/invite/page.tsx`
- `src/app/login/page.tsx`
- `src/app/neighborhood/LocateButton.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/NewCommunityDialog.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/DeleteAccountButton.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/FlagButton.tsx`
- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/BadgeCelebration.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/MapPicker.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/PushToggle.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/lib/chips.ts`


### 2026-08-17 — Filters sits beside the community dropdown

- `src/app/people/page.tsx`


### 2026-08-17 — Rail: weight eases on hover via variable Roboto, slate palette

- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-17 — Thicker slate filter buttons; community picker back to a dropdown

- `src/app/people/page.tsx`
- `src/components/CommunityFilter.tsx`
- `src/lib/chips.ts`


### 2026-08-17 — Feed tags become one checkable multi-select dropdown

- `src/app/people/page.tsx`
- `src/components/TagFilter.tsx`


### 2026-08-17 — Feed filters as Nextdoor-style buttons; drop the redundant heading

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`
- `src/components/CommunityFilter.tsx`
- `src/lib/chips.ts`


### 2026-08-17 — Explore becomes a community directory; founding banner moves to People around (me)

- `src/app/explore/page.tsx`
- `src/app/neighborhood/communityActions.ts`
- `src/app/people/page.tsx`


### 2026-08-17 — Rail: People around (me), Explore Communities

- `src/components/Sidebar.tsx`


### 2026-08-17 — People lists: no frames, real avatars; community form moves behind a button

- `src/app/people/NewCommunityDialog.tsx`
- `src/app/people/page.tsx`


### 2026-08-17 — Draw an avatar for every demo neighbor

- `public/avatars/demo/u1.svg`
- `public/avatars/demo/u10.svg`
- `public/avatars/demo/u100.svg`
- `public/avatars/demo/u11.svg`
- `public/avatars/demo/u12.svg`
- `public/avatars/demo/u13.svg`
- `public/avatars/demo/u14.svg`
- `public/avatars/demo/u15.svg`
- `public/avatars/demo/u16.svg`
- `public/avatars/demo/u17.svg`
- `public/avatars/demo/u18.svg`
- `public/avatars/demo/u19.svg`
- `public/avatars/demo/u2.svg`
- `public/avatars/demo/u20.svg`
- `public/avatars/demo/u21.svg`
- `public/avatars/demo/u22.svg`
- `public/avatars/demo/u23.svg`
- `public/avatars/demo/u24.svg`
- `public/avatars/demo/u25.svg`
- `public/avatars/demo/u26.svg`
- `public/avatars/demo/u27.svg`
- `public/avatars/demo/u28.svg`
- `public/avatars/demo/u29.svg`
- `public/avatars/demo/u3.svg`
- `public/avatars/demo/u30.svg`
- `public/avatars/demo/u31.svg`
- `public/avatars/demo/u32.svg`
- `public/avatars/demo/u33.svg`
- `public/avatars/demo/u34.svg`
- `public/avatars/demo/u35.svg`
- `public/avatars/demo/u36.svg`
- `public/avatars/demo/u37.svg`
- `public/avatars/demo/u38.svg`
- `public/avatars/demo/u39.svg`
- `public/avatars/demo/u4.svg`
- `public/avatars/demo/u40.svg`
- `public/avatars/demo/u41.svg`
- `public/avatars/demo/u42.svg`
- `public/avatars/demo/u43.svg`
- `public/avatars/demo/u44.svg`
- `public/avatars/demo/u45.svg`
- `public/avatars/demo/u46.svg`
- `public/avatars/demo/u47.svg`
- `public/avatars/demo/u48.svg`
- `public/avatars/demo/u49.svg`
- `public/avatars/demo/u5.svg`
- `public/avatars/demo/u50.svg`
- `public/avatars/demo/u51.svg`
- `public/avatars/demo/u52.svg`
- `public/avatars/demo/u53.svg`
- `public/avatars/demo/u54.svg`
- `public/avatars/demo/u55.svg`
- `public/avatars/demo/u56.svg`
- `public/avatars/demo/u57.svg`
- `public/avatars/demo/u58.svg`
- `public/avatars/demo/u59.svg`
- `public/avatars/demo/u6.svg`
- `public/avatars/demo/u60.svg`
- `public/avatars/demo/u61.svg`
- `public/avatars/demo/u62.svg`
- `public/avatars/demo/u63.svg`
- `public/avatars/demo/u64.svg`
- `public/avatars/demo/u65.svg`
- `public/avatars/demo/u66.svg`
- `public/avatars/demo/u67.svg`
- `public/avatars/demo/u68.svg`
- `public/avatars/demo/u69.svg`
- `public/avatars/demo/u7.svg`
- `public/avatars/demo/u70.svg`
- `public/avatars/demo/u71.svg`
- `public/avatars/demo/u72.svg`
- `public/avatars/demo/u73.svg`
- `public/avatars/demo/u74.svg`
- `public/avatars/demo/u75.svg`
- `public/avatars/demo/u76.svg`
- `public/avatars/demo/u77.svg`
- `public/avatars/demo/u78.svg`
- `public/avatars/demo/u79.svg`
- `public/avatars/demo/u8.svg`
- `public/avatars/demo/u80.svg`
- `public/avatars/demo/u81.svg`
- `public/avatars/demo/u82.svg`
- `public/avatars/demo/u83.svg`
- `public/avatars/demo/u84.svg`
- `public/avatars/demo/u85.svg`
- `public/avatars/demo/u86.svg`
- `public/avatars/demo/u87.svg`
- `public/avatars/demo/u88.svg`
- `public/avatars/demo/u89.svg`
- `public/avatars/demo/u9.svg`
- `public/avatars/demo/u90.svg`
- `public/avatars/demo/u91.svg`
- `public/avatars/demo/u92.svg`
- `public/avatars/demo/u93.svg`
- `public/avatars/demo/u94.svg`
- `public/avatars/demo/u95.svg`
- `public/avatars/demo/u96.svg`
- `public/avatars/demo/u97.svg`
- `public/avatars/demo/u98.svg`
- `public/avatars/demo/u99.svg`
- `public/people1.webp`
- `public/people2.webp`
- `public/people3.webp`
- `scripts/gen-demo-avatars.mjs`
- `supabase/demo-avatars.sql`


### 2026-08-17 — docs: Tier 4b HOA/community-association partnership targets (CAI, registries, management companies, NUSA, Denver INC) + partnership shapes

- `docs/OUTREACH_TARGETS.md`


### 2026-08-17 — Fix login outage (NULL auth tokens from the demo seed); map falls back to the neighborhood

- `scripts/demo-seed-large.sql`
- `scripts/demo-seed.sql`
- `scripts/generate-demo-seed.mjs`
- `src/app/projects/[id]/page.tsx`
- `src/components/NeighborhoodMap.tsx`
- `supabase/migrations/0041_auth_null_tokens.sql`


### 2026-08-17 — Drop the rules around the project page's star row

- `src/app/projects/[id]/page.tsx`


### 2026-08-17 — Project page: edit panel, feed-style star/message row, tag-based status and meta

- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/StateTag.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/components/ProjectHero.tsx`
- `src/lib/projects.ts`


### 2026-08-17 — Restore rounded frames, unframe the team list, move steward buttons beside their sections

- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/ProjectHero.tsx`


### 2026-08-17 — Project page: view mode by default, shared photo header, square frames

- `src/app/projects/[id]/OwnerTools.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/ProjectHero.tsx`


### 2026-08-17 — Feed card: title and starter on the photo, star + message actions, category-tinted shadow

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`
- `src/app/projects/actions.ts`
- `src/components/ProjectFeedCard.tsx`
- `src/components/SubmitButton.tsx`
- `src/lib/feed.ts`
- `src/lib/projects.ts`


### 2026-08-17 — Admins are exempt from the abuse caps; project map matches every other page

- `docs/ARCHITECTURE.md`
- `src/app/projects/[id]/page.tsx`
- `src/components/TopBar.tsx`
- `supabase/migrations/0040_admins_uncapped.sql`


### 2026-08-17 — Search now returns people, events, offers AND projects

- `docs/UX_SPEC.md`
- `src/app/explore/page.tsx`


### 2026-08-17 — Reduced-motion support, app-wide

- `src/app/globals.css`


### 2026-08-17 — Photographer credit travels with the photo (0039), plus the bug that ate it

- `src/app/api/unsplash-photos/route.ts`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0039_photo_credit.sql`


### 2026-08-17 — Private impact score (closes Phase 1) + cap notices at the wizard doors

- `src/app/analytics/page.tsx`
- `src/app/asks/AskComposer.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/AsksSection.tsx`
- `src/lib/impact.ts`
- `supabase/migrations/0038_action_count.sql`


### 2026-08-17 — Sweep: pending states on every row-creating submit, duplicates purged

- `src/app/chats/Composer.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/people/page.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/components/SubmitButton.tsx`


### 2026-08-17 — Fix: submit buttons gave no feedback, so one click became ten projects

- `src/app/asks/AskComposer.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/SubmitButton.tsx`


### 2026-08-17 — Small help becomes a wizard; cover photo steps instead of showing a gallery

- `docs/UX_SPEC.md`
- `src/app/asks/AskComposer.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/StockPhotoPicker.tsx`
- `src/components/useStockPhotos.ts`


### 2026-08-16 — Warm all 21 adult-group photo queries; ask composer becomes a lightbox

- `docs/UX_SPEC.md`
- `src/app/asks/AskComposer.tsx`


### 2026-08-16 — Cover photos follow the activity, show groups of adults, and never blank

- `scripts/warm-stock-photos.mjs`
- `src/app/api/unsplash-photos/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/StockPhotoPicker.tsx`


### 2026-08-16 — Cover twice as tall with a gradient scrim, edit cue on the description

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-16 — Step 3: auto-loaded blurred cover, six timing cards, prose description

- `docs/UX_SPEC.md`
- `src/app/explore/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/StockPhotoPicker.tsx`
- `src/lib/feed.ts`
- `src/lib/projects.ts`
- `supabase/migrations/0037_project_when.sql`


### 2026-08-16 — Stock photos: fix the one-photo-one-query flaw, pre-warm 390 photos

- `docs/ARCHITECTURE.md`
- `scripts/warm-stock-photos.mjs`
- `src/app/api/unsplash-photos/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `supabase/migrations/0036_stock_photo_queries.sql`


### 2026-08-16 — Fetch Unsplash's max 30 photos per query instead of 12

- `src/app/api/unsplash-photos/route.ts`


### 2026-08-16 — Stock photos: cache + per-city recency, and The basics previews the post

- `docs/UX_SPEC.md`
- `src/app/api/unsplash-photos/route.ts`
- `src/app/api/unsplash-photos/track/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/StockPhotoPicker.tsx`
- `supabase/migrations/0035_stock_photos.sql`


### 2026-08-15 — Wizard: 3 free stock photos alongside upload, via the Unsplash API

- `docs/ARCHITECTURE.md`
- `docs/UX_SPEC.md`
- `src/app/api/unsplash-photos/route.ts`
- `src/app/api/unsplash-photos/track/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/StockPhotoPicker.tsx`


### 2026-08-15 — Fix: 'Ask for small help' did nothing when already on People around

- `src/app/asks/AskComposer.tsx`


### 2026-08-12 — Wider content, bolder borders, and a fixed search bar

- `docs/UX_SPEC.md`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/asks/AskComposer.tsx`
- `src/app/chats/Composer.tsx`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/login/page.tsx`
- `src/app/neighborhood/LocateButton.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/DeleteAccountButton.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/FlagButton.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/CommunityFilter.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/PushToggle.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`


### 2026-08-12 — Content further right, neutral borders become solid slate (blueish-gray)

- `docs/UX_SPEC.md`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/asks/AskComposer.tsx`
- `src/app/chats/Composer.tsx`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/login/page.tsx`
- `src/app/neighborhood/LocateButton.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/DeleteAccountButton.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/FlagButton.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/CommunityFilter.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/PushToggle.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`


### 2026-08-12 — Content shifts right, neutral borders darken one step

- `docs/UX_SPEC.md`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/asks/AskComposer.tsx`
- `src/app/chats/Composer.tsx`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/login/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/FlagButton.tsx`
- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/app/settings/page.tsx`
- `src/app/start/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/CommunityFilter.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PhotoPicker.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`


### 2026-08-11 — Bigger corner X, no People title, community dropdown, five-door composer

- `docs/UX_SPEC.md`
- `src/app/people/page.tsx`
- `src/app/projects/new/CloseWizard.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/CommunityFilter.tsx`
- `src/components/FeedComposer.tsx`


### 2026-08-11 — The idea wizard becomes a full-page lightbox

- `docs/UX_SPEC.md`
- `src/app/projects/new/CloseWizard.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-11 — Composer: drop the avatar

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`
- `src/components/FeedComposer.tsx`


### 2026-08-11 — Composer on one row; drop the pulse chips from both feeds

- `src/app/explore/page.tsx`
- `src/app/people/page.tsx`
- `src/components/FeedComposer.tsx`


### 2026-08-11 — Composer strip: shorter prompt, buttons split evenly and aligned

- `src/components/FeedComposer.tsx`


### 2026-08-11 — peoplearound.com opens on People around; Explore moves to its own route

- `docs/UX_SPEC.md`
- `src/app/explore/page.tsx`
- `src/app/page.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-11 — Sidebar: color only the first letter, and fix a broken Ask link

- `docs/UX_SPEC.md`
- `src/components/Sidebar.tsx`


### 2026-08-11 — People around becomes Explore's twin, scoped to your own communities

- `docs/UX_SPEC.md`
- `src/app/people/page.tsx`
- `src/components/ProjectFeedCard.tsx`
- `src/lib/feed.ts`


### 2026-08-11 — Sidebar: bigger text, inactive rails go fully regular weight

- `src/components/Sidebar.tsx`


### 2026-08-11 — Rail back to neutral, wider sidebar, Roboto, Explore-style People header

- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/globals.css`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/layout.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`


### 2026-08-11 — Rail letters wear the wordmark's colors, Explore gets a composer strip

- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/FeedComposer.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`


### 2026-08-11 — The rail spells PEOPLE, and the shell breathes on the left

- `docs/UX_SPEC.md`
- `src/app/asks/askActions.ts`
- `src/app/asks/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/neighborhood/communityActions.ts`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/FavesList.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/navCounts.ts`


### 2026-08-11 — Inter replaces Arial app-wide, and rails bold on hover

- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-11 — Six rails: Local Faves joins People around, Small help joins My Communities

- `docs/UX_SPEC.md`
- `src/app/admin/page.tsx`
- `src/app/analytics/page.tsx`
- `src/app/asks/askActions.ts`
- `src/app/asks/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/AsksSection.tsx`
- `src/components/FavesList.tsx`
- `src/components/MapShell.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`
- `src/lib/navCounts.ts`


### 2026-08-11 — Wizard adopts the colour of the intent you picked

- `docs/UX_SPEC.md`
- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-11 — Sidebar tagline: drop italic, semibold weight

- `src/components/Sidebar.tsx`


### 2026-08-11 — Sidebar tagline: bump to 12px

- `src/components/Sidebar.tsx`


### 2026-08-11 — Tagline fits on one line under the wordmark

- `docs/MARKETING.md`
- `src/app/login/page.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-08-11 — Per-intent project tags, and the tagline becomes the brand name

- `docs/MARKETING.md`
- `src/app/login/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`
- `src/lib/projects.ts`


### 2026-08-11 — Wizard: 2-row description textarea, 'Already started' instead of 'Already building'

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-11 — The basics: drop the title field, add an edit pencil, rename the description

- `docs/UX_SPEC.md`
- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-11 — The basics: a blue summary line, and lighter form furniture

- `src/app/projects/new/IdeaForm.tsx`
- `src/components/PhotoPicker.tsx`


### 2026-08-11 — Wizard: stepper moves to the right rail, tighter step 2, Back leads every row

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Your idea: a Next button that skips the assistant and keeps your words

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Wizard page: drop the subtitle and the emerald panel around step 2

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-10 — Quick-pick cards: shorter, real example on the flip side, bridge line to free text

- `public/faces/dana.webp`
- `public/faces/elena.webp`
- `public/faces/grace.webp`
- `public/faces/hannah.webp`
- `public/faces/ken.webp`
- `public/faces/leo.webp`
- `public/faces/lily.webp`
- `public/faces/marcus.webp`
- `public/faces/mei.webp`
- `public/faces/miguel.webp`
- `public/faces/ruth.webp`
- `public/faces/sam.webp`
- `public/faces/tom.webp`
- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Quick-pick cards match the intent cards: colored gradients, hover flip

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Your idea step: quick-pick cards per intent, heading carries the choice

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Sidebar buttons: both solid, left-aligned, lucide icons

- `docs/UX_SPEC.md`
- `src/components/Sidebar.tsx`


### 2026-08-10 — Intent step: 'I'd like to:' framing, cards become verbs

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Intent cards: saturated gradient fronts instead of pale tints

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Flip cards use real headshots from the face set

- `public/faces/anna.webp`
- `public/faces/jonathan.webp`
- `public/faces/people1.webp`
- `public/faces/people2.webp`
- `public/faces/people3.webp`
- `public/faces/rosa.webp`
- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Wizard intent cards: color-tinted, flip on hover to a real example

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Wizard: opening step asks what kind of thing this is

- `docs/UX_SPEC.md`
- `src/app/api/shape-idea/route.ts`
- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-10 — Wizard page heading: 'Start something with people' (matches button label)

- `src/app/manifest.ts`
- `src/app/projects/new/page.tsx`


### 2026-08-10 — Primary button: 'Start something with people' instead of 'Share something to do'

- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-08-10 — Login page: align headline and section titles with brand tagline

- `src/app/login/page.tsx`


### 2026-08-10 — Sidebar: sparkles icon on the share button, doors back between rails and utilities

- `docs/UX_SPEC.md`
- `src/components/Sidebar.tsx`


### 2026-08-10 — Sidebar: both start-buttons above the rails, and 'Share something to do'

- `docs/UX_SPEC.md`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-08-10 — Tagline under the logo: 'Let's do something together.'

- `docs/UX_SPEC.md`
- `src/app/login/page.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-08-10 — docs: brand voice (tagline, CTA, core question) in MARKETING.md; non-goals section in CONCEPT.md

- `docs/CONCEPT.md`
- `docs/MARKETING.md`


### 2026-08-10 — Sidebar: one number per rail, and drop the community stats block

- `docs/UX_SPEC.md`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/navCounts.ts`


### 2026-08-08 — Map: community switcher pills, and a map on My ideas

- `docs/UX_SPEC.md`
- `src/app/ideas/page.tsx`
- `src/components/MapShell.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/lib/mapPins.ts`


### 2026-08-07 — Every around-me map frames your neighborhood, not the continent

- `docs/UX_SPEC.md`
- `src/components/MapShell.tsx`
- `src/components/NeighborhoodMap.tsx`


### 2026-08-07 — Pin pickers open on your neighborhood, not the whole planet

- `docs/UX_SPEC.md`
- `src/app/asks/AskComposer.tsx`
- `src/app/asks/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/page.tsx`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/MapPicker.tsx`
- `src/lib/mapPins.ts`


### 2026-08-07 — Sidebar: 'Ask for small help' button; fold Groups into People around and Playbooks into My ideas

- `docs/UX_SPEC.md`
- `src/app/asks/AskComposer.tsx`
- `src/app/asks/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/people/page.tsx`
- `src/app/playbooks/page.tsx`
- `src/app/profile/page.tsx`
- `src/components/PlaybookList.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-07 — Small help: ask for a hand with an honest time estimate

- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`
- `docs/UX_SPEC.md`
- `src/app/asks/AskComposer.tsx`
- `src/app/asks/askActions.ts`
- `src/app/asks/page.tsx`
- `src/app/help/page.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/asks.ts`
- `src/lib/mapPins.ts`
- `supabase/migrations/0033_small_help.sql`
- `supabase/migrations/0034_offer_claim_guard.sql`


### 2026-08-07 — Logo v6.4: darken 'around' ink from #6E6E73 to #58585C (light mode); dark mode stays #D4D4D8 for legibility

- `docs/MARKETING.md`
- `docs/OUTREACH_TARGETS.md`
- `public/logo-light.svg`
- `public/logo.svg`
- `scripts/gen-logo.mjs`
- `src/app/icon.svg`


### 2026-08-07 — Tier 2 complete: PWA install (manifest, icons, offline shell) and opt-in Web Push delivered from the notifications table by a 10-minute cron

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`
- `docs/ROADMAP.md`
- `docs/UX_SPEC.md`
- `public/apple-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `public/sw.js`
- `src/app/api/push/route.ts`
- `src/app/api/push/subscribe/route.ts`
- `src/app/layout.tsx`
- `src/app/manifest.ts`
- `src/app/offline/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/InstallPrompt.tsx`
- `src/components/PushToggle.tsx`
- `src/components/ServiceWorker.tsx`
- `supabase/migrations/0032_push_subscriptions.sql`
- `vercel.json`


### 2026-08-07 — Security: upgrade next 16.2.7 to 16.3.0 - clears all HIGH advisories incl. GHSA-6gpp-xcg3-4w24 proxy/middleware auth bypass (auth guard lives in src/proxy.ts) plus SSRF/DoS/cache-confusion and vulnerable postcss; npm audit now 0 vulnerabilities; build passes, auth redirect and public routes verified on dev server

- `package-lock.json`
- `package.json`


### 2026-08-07 — Tier 2: playbooks (proven starting points that prefill the wizard), collective milestones on the feed, and /recap neighborhood year in review

- `package-lock.json`
- `package.json`
- `src/app/page.tsx`
- `src/app/playbooks/page.tsx`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/recap/page.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/milestones.ts`
- `src/lib/playbooks.ts`


### 2026-08-07 — Profile map: your world (your spot, communities, ideas, faves, events) plus private location control and communities/events sections; migration 0031

- `docs/DATA_MODEL.md`
- `docs/UX_SPEC.md`
- `src/app/profile/LocationCard.tsx`
- `src/app/profile/locationActions.ts`
- `src/app/profile/page.tsx`
- `src/lib/mapPins.ts`
- `supabase/migrations/0031_user_location.sql`


### 2026-08-07 — Spatial context for offers (approximate pin + place text, rounded to ~110m), groups (community centres), and people (community clusters with headcounts, never individuals); migration 0030

- `docs/DATA_MODEL.md`
- `docs/UX_SPEC.md`
- `src/app/groups/page.tsx`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/offerActions.ts`
- `src/app/offers/page.tsx`
- `src/app/people/page.tsx`
- `src/lib/mapPins.ts`
- `supabase/migrations/0030_offer_location.sql`


### 2026-08-07 — Map shell on every around-me page (faves, groups, events, offers, people, communities) via a shared MapShell; rename to My Communities

- `docs/UX_SPEC.md`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/offers/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/components/MapShell.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/mapPins.ts`


### 2026-08-07 — Logo v6.3: normalize 'around' to people's exact x-height (emboldening had left it ~30 units taller; measured-band uniform rescale, favicon too); ink softened to gray #6E6E73 light / #D4D4D8 dark

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `scripts/gen-logo.mjs`
- `src/app/icon.svg`


### 2026-08-07 — Tier 2: reputation and skills assembled from confirmed contributions (ranked by distinct attesters, never volume); docs for co-organizer + gardener + reputation

- `docs/FEATURE_IDEAS.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`


### 2026-08-07 — Logo v6.2: tighten spacing - word gap 105 to 70, 'around' letter gaps reduced 40 each (floored at 3 where r's arm nearly touches o); around placed by bbox after emboldening

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `scripts/gen-logo.mjs`
- `src/app/profile/page.tsx`
- `src/lib/reputation.ts`


### 2026-08-07 — Tier 2: AI Gardener phase 2 — private stall nudges and dignified off-ramps for quiet projects (DeepSeek, weekly cron, founder-only, dismissible); migration 0029

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `scripts/gen-logo.mjs`
- `src/app/api/gardener/route.ts`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/updateActions.ts`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0029_gardener_nudges.sql`
- `vercel.json`


### 2026-08-07 — Tier 2: co-organizer role — founders promote teammates who can then accept joins, run events, and accept others' contributions (never their own); migration 0028

- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `supabase/migrations/0028_co_organizers.sql`


### 2026-08-07 — Tier 2: offers board (give/lend/skill, community-scoped, claim flow, no money anywhere) — migration 0027

- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `src/app/offers/OfferComposer.tsx`
- `src/app/offers/offerActions.ts`
- `src/app/offers/page.tsx`
- `src/components/Sidebar.tsx`
- `supabase/migrations/0027_offers.sql`


### 2026-08-07 — Grant admin to the operator's app login (peoplearound.alexandre@gmail.com) alongside the GitHub account

- `supabase/migrations/0026_admin_accounts.sql`


### 2026-08-07 — Tier 1 part 3: /admin ops console (flag queue, community cleanup, health strip) with is_admin gating; docs for the whole batch

- `docs/DATA_MODEL.md`
- `docs/FEATURE_IDEAS.md`
- `docs/ROADMAP.md`
- `src/app/admin/adminActions.ts`
- `src/app/admin/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-07 — Tier 1 part 2: persistent notification inbox (bell reads the table, mark-all-read, unread styling) and weekly digest email (Vercel Cron + Resend, quiet weeks send nothing, Settings opt-out)

- `src/app/api/digest/route.ts`
- `src/app/notificationActions.ts`
- `src/app/settings/page.tsx`
- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`
- `src/lib/supabase/proxy.ts`
- `vercel.json`


### 2026-08-07 — Tier 1 part 1: add-to-calendar on events (.ics + Google), feed filter chips (category/help/event-soon), onboarding first-action nudge; notifications schema + fan-out triggers (migration 0025)

- `src/app/api/event-ics/route.ts`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0025_notifications_and_admin.sql`


### 2026-08-07 — Correct stale AI model reference and list new tables/storage in the architecture table

- `docs/ARCHITECTURE.md`


### 2026-08-07 — Docs catch-up: DATA_MODEL tables for updates/flags/views/rate-limit ledger, ROADMAP shipped list, UX_SPEC screens 4.13-4.15, AI provider correction

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/ROADMAP.md`
- `docs/UX_SPEC.md`


### 2026-08-07 — Fix reviewer-found RSVP staleness (trigger touches parent event), cap realtime debounce at 10s, store JPEG bytes under .jpg paths, flatten transparency to white before JPEG encode

- `docs/SCALING.md`
- `src/app/settings/PhotoUploads.tsx`
- `src/components/LiveRefresh.tsx`
- `src/lib/image.ts`
- `supabase/migrations/0024_rsvp_touches_event.sql`


### 2026-08-07 — Fix two defects in the scaling pass: apply EXIF orientation when downscaling photos, and REPLICA IDENTITY FULL so filtered realtime catches deletes

- `docs/SCALING.md`
- `src/lib/image.ts`
- `supabase/migrations/0023_realtime_delete_filters.sql`


### 2026-08-07 — docs: add BUSINESS.md — monetization streams, sequencing, break-even

- `docs/BUSINESS.md`


### 2026-08-07 — Scaling fixes: filtered+visibility-gated realtime with polling fallback, client-side image downscaling, swappable map tile provider, Haiku fallback for AI; add docs/SCALING.md

- `docs/SCALING.md`
- `src/app/api/shape-idea/route.ts`
- `src/app/chats/page.tsx`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/components/LiveRefresh.tsx`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/PhotoPicker.tsx`
- `src/lib/image.ts`


### 2026-08-07 — Analytics page (/analytics): funnel, 30-day view trend, per-idea table; map now focuses on local+city pins instead of zooming out to the continent

- `docs/FEATURE_IDEAS.md`
- `src/app/analytics/page.tsx`
- `src/app/page.tsx`
- `src/app/profile/page.tsx`
- `src/components/Sidebar.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0022_view_trends.sql`


### 2026-08-07 — Brand tooling: commit logo generator as scripts/gen-logo.mjs (variants quicksand/poppins/comfortaa + licensed-leksen slot, synthetic embolden via rounded polygon offset); verified byte-identical to shipped v6.1 assets; npm audit fix for dev tooling

- `package-lock.json`
- `package.json`
- `scripts/gen-logo.mjs`


### 2026-08-07 — Logo v6.1: switch wordmark to Quicksand - colored glass 'people' (Medium), 'around' Bold emboldened +15 units via rounded polygon offset (synthetic ExtraBold, round terminals preserved); favicon matches

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-07 — Logo v6: invert the two words - 'people' colored per letter with 70-unit glass overlap (Poppins Medium), 'around' solid ink Poppins ExtraBold; favicon pa inverted to match

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-06 — Logo v5.1: 'around' letters now overlap 70 units with 0.88 translucency (layered-glass color mixing, placed by bbox so bearings can't eat the overlap); favicon pa overlaps too

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-06 — Logo v5: full redesign - lowercase Poppins editorial wordmark, 'people' in Light ink, 'around' Medium with one brand color per letter; matching pa favicon; text vectorized to paths (OFL font, not shipped)

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-06 — Project page: sticky full-height map in the right column, matching the feed's split shell

- `src/app/projects/[id]/page.tsx`


### 2026-08-06 — Mark photo uploads and project updates as shipped in the feature backlog

- `docs/FEATURE_IDEAS.md`


### 2026-08-06 — Tier 1: real photo uploads (projects bucket, wizard + owner editor) and project updates (build log posts into the timeline)

- `src/app/projects/[id]/UpdateComposer.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/projects/updateActions.ts`
- `src/components/PhotoPicker.tsx`
- `supabase/migrations/0021_project_photos_and_updates.sql`


### 2026-08-06 — Profile analytics (idea views with private per-day dedup, messages sent, stars given, neighbors brought) and FEATURE_IDEAS.md backlog

- `docs/FEATURE_IDEAS.md`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `supabase/migrations/0020_project_views.sql`


### 2026-08-06 — First Idea badge (one-time) with celebration on the project page; community flagging with ops review email at 3 flags

- `docs/ARCHITECTURE.md`
- `docs/INCENTIVES.md`
- `src/app/projects/[id]/FlagButton.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/flagActions.ts`
- `src/lib/badges.ts`
- `supabase/migrations/0019_project_flags.sql`


### 2026-08-06 — Logo: restore the PEOPLE letter overlap and original cap height after thinning - inset 47.4/1000em then rescale, reproducing every original letter separation; favicon recentred

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-06 — Logo: thin the wordmark — inset glyphs 40/1000em (stem 199 to 119), applied to logo.svg, logo-light/dark.svg and the app icon

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-08-05 — Wider wizard (fluid column), AI refiner on DeepSeek (Anthropic fallback), skip link only shown as AI-failure escape hatch

- `src/app/api/shape-idea/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-05 — Wizard focus mode: extra-large typography and controls, white veil over the sidebar (logo stays)

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`


### 2026-08-05 — Example ideas in two columns; widen wizard page accordingly

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-04 — Inspiration rail on step 1: ten tappable example ideas that prefill the talk-it-out box

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-04 — Widen the start-an-idea wizard to max-w-3xl

- `src/app/projects/new/page.tsx`


### 2026-08-04 — Wizard progress: numbered step chips (1-4), bigger bolder labels

- `src/app/projects/new/IdeaForm.tsx`


### 2026-08-04 — Start an idea: renamed title, wider title-to-wizard spacing, bigger bolder step headings

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-04 — Bigger, bolder page titles (text-3xl extrabold) and darker section headers for readability

- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`


### 2026-08-04 — Tighten share-an-idea wizard copy: half the words, same warmth

- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/MapPicker.tsx`


### 2026-08-04 — Widen the neighborhood map column (50% lg / 53% xl, top bar mirrored)

- `src/app/page.tsx`
- `src/components/TopBar.tsx`


### 2026-08-04 — Nudge search bar and content column right on desktop (shared lg:pl-16)

- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/TopBar.tsx`


### 2026-08-04 — Align content precisely with the top search bar: left-align the search column, normalize page padding to px-4/lg:px-8 everywhere

- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/TopBar.tsx`


### 2026-08-04 — Project cover photos (9 generated images on demo projects, feed card + detail hero) and left-align app content with the search bar

- `public/photos/air-quality.jpg`
- `public/photos/choir.jpg`
- `public/photos/contact-tree.jpg`
- `public/photos/costumes.jpg`
- `public/photos/midnight-football.jpg`
- `public/photos/park-cleanup.jpg`
- `public/photos/solar-roof.jpg`
- `public/photos/swim-lessons.jpg`
- `public/photos/window-boxes.jpg`
- `scripts/demo-seed-large.sql`
- `scripts/generate-demo-seed.mjs`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/invite/page.tsx`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/app/settings/page.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0018_project_photos.sql`


### 2026-08-04 — Anti-abuse pass: DB-enforced per-user caps (projects/communities/conversations/messages/AI shaping), 429 on shape-idea, Turnstile CAPTCHA wiring

- `docs/ARCHITECTURE.md`
- `scripts/configure-captcha.mjs`
- `src/app/api/shape-idea/route.ts`
- `src/app/login/actions.ts`
- `src/app/login/page.tsx`
- `supabase/migrations/0017_abuse_caps.sql`


### 2026-08-04 — Marketing: public /start landing page (run club / pickup soccer / pickleball starter plans), docs/MARKETING.md with sports-association outreach plan and email templates

- `docs/MARKETING.md`
- `src/app/start/page.tsx`
- `src/lib/supabase/proxy.ts`


### 2026-08-04 — Docs: properly document messaging (/chats, participant-scoped RLS) and multi-community membership; fix stale neighborhoods write-path claim

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/UX_SPEC.md`


### 2026-08-04 — Badge patch: extend the P's stem below the ribbon (foot was hidden); celebrate new badges on the home feed so founding fires at first login

- `src/app/page.tsx`
- `src/components/BadgeMedallion.tsx`


### 2026-08-04 — Badge patches (P-silhouette + gradient ribbon, per brand mockups) and one-time unlock celebration with confetti; dev badge gallery

- `docs/INCENTIVES.md`
- `src/app/dev/badges/page.tsx`
- `src/app/profile/page.tsx`
- `src/components/BadgeCelebration.tsx`
- `src/components/BadgeMedallion.tsx`
- `src/lib/supabase/proxy.ts`


### 2026-08-04 — Badges v1 (derived medallions, earned-only), delete-account with confirm lightbox, branded auth emails via Resend SMTP; INCENTIVES.md updated

- `docs/INCENTIVES.md`
- `scripts/configure-auth-email.mjs`
- `src/app/profile/DeleteAccountButton.tsx`
- `src/app/profile/actions.ts`
- `src/app/profile/page.tsx`
- `src/components/BadgeMedallion.tsx`
- `src/lib/badges.ts`


### 2026-08-04 — Add INCENTIVES.md living incentives record; bring docs up to date: frontier locations, security posture, auto-locate onboarding, founding neighbors, communities generalization

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/INCENTIVES.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `docs/UX_SPEC.md`


### 2026-08-03 — Founding Neighbors incentive: permanent first-10 status, personal invite links with attribution (invited_by), founding-era growth banner

- `src/app/invite/CopyLinkButton.tsx`
- `src/app/invite/page.tsx`
- `src/app/page.tsx`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0016_invite_attribution.sql`


### 2026-08-03 — Require sign-up before frontier registration: anonymous visitors get name preview only; place is created on first signed-in visit

- `src/app/api/register-location/route.ts`
- `src/app/login/AutoLocate.tsx`
- `src/app/page.tsx`
- `src/lib/frontier.ts`


### 2026-08-03 — Harden frontier endpoint: service-role-only register RPC, DB-enforced per-IP and global daily caps, origin check, in-memory throttle, salted IP hashing

- `package-lock.json`
- `package.json`
- `src/app/api/register-location/route.ts`
- `src/lib/supabase/admin.ts`
- `supabase/migrations/0015_frontier_hardening.sql`


### 2026-08-03 — Frontier locations: auto-register uncovered places (Nominatim + dedupe) and email ops alert; neighborhood centers for matching

- `src/app/api/register-location/route.ts`
- `src/app/login/AutoLocate.tsx`
- `src/lib/supabase/proxy.ts`
- `supabase/migrations/0014_frontier_locations.sql`


### 2026-08-03 — Auto location popup for logged-out visitors: anon locate_teaser RPC, landing teaser banner, neighborhood auto-claim after sign-up

- `src/app/login/AutoLocate.tsx`
- `src/app/login/page.tsx`
- `src/app/page.tsx`
- `supabase/migrations/0013_public_locate.sql`


### 2026-07-31 — Landing ideas: 3-column photo card grid with collage crops

- `src/app/login/page.tsx`


### 2026-07-31 — Hero overlay: deepen mid and bottom stops (via 60, to 35)

- `src/app/login/page.tsx`


### 2026-07-31 — Hero overlay: vertical gradient, dark at top easing lighter at bottom

- `src/app/login/page.tsx`


### 2026-07-31 — Full-bleed hero collage to page top; white nav + dark-variant logo over photo

- `src/app/login/page.tsx`


### 2026-07-31 — Fix ambiguous profiles->neighborhoods embeds after 0011 (broke home redirect); photo collage hero with dark overlay

- `public/hero-collage.jpg`
- `src/app/login/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/settings/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/TopBar.tsx`


### 2026-07-31 — Fix onboarding dead-end: joining a community falls back to setting primary before migration 0011

- `src/app/neighborhood/communityActions.ts`


### 2026-07-31 — Hero collage of project tiles on the landing page

- `src/app/login/page.tsx`


### 2026-07-31 — Nextdoor-style logged-out landing page with live public ideas list (migration 0012)

- `src/app/login/page.tsx`
- `supabase/migrations/0012_public_ideas.sql`


### 2026-07-31 — Messaging (chats) + multi-community membership with kinds; migration 0011

- `README.md`
- `src/app/chats/Composer.tsx`
- `src/app/chats/MarkRead.tsx`
- `src/app/chats/actions.ts`
- `src/app/chats/page.tsx`
- `src/app/connections/page.tsx`
- `src/app/neighborhood/communityActions.ts`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBarIcons.tsx`
- `src/lib/communities.ts`
- `supabase/migrations/0011_communities_and_chats.sql`


### 2026-07-31 — Nextdoor-style Edit Profile (bio/pronouns/hometown/photos), lucide outline icons, tagline in docs

- `README.md`
- `docs/CONCEPT.md`
- `package-lock.json`
- `package.json`
- `src/app/profile/page.tsx`
- `src/app/settings/PhotoUploads.tsx`
- `src/app/settings/actions.ts`
- `src/app/settings/page.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`
- `supabase/migrations/0010_profile_fields.sql`


### 2026-07-31 — New tagline: Build ideas with your communities

- `src/app/help/page.tsx`
- `src/app/layout.tsx`
- `src/app/login/page.tsx`


### 2026-07-31 — Profile page + Nextdoor-style dropdown header with View profile

- `src/app/profile/page.tsx`
- `src/components/ProfileMenu.tsx`


### 2026-07-31 — Top bar: notifications bell (join requests + stars) and messages icon

- `src/components/TopBar.tsx`
- `src/components/TopBarIcons.tsx`


### 2026-07-31 — Home title: Communities (city/your ideas/total ideas)

- `src/app/page.tsx`


### 2026-07-31 — Top bar alignment + transparency, My ideas + My connections pages, My community block with neighborhood stats

- `src/app/connections/page.tsx`
- `src/app/ideas/page.tsx`
- `src/app/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`


### 2026-07-31 — Bigger sidebar logo (full-width in a wider rail)

- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-07-30 — Nextdoor-style chrome: top bar with search + profile menu, expanded sidebar, new Events/People/Faves/Groups/Settings/Help/Invite pages

- `src/app/events/page.tsx`
- `src/app/faves/page.tsx`
- `src/app/groups/page.tsx`
- `src/app/help/page.tsx`
- `src/app/invite/CopyLinkButton.tsx`
- `src/app/invite/page.tsx`
- `src/app/page.tsx`
- `src/app/people/page.tsx`
- `src/app/settings/actions.ts`
- `src/app/settings/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/ProfileMenu.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopBar.tsx`


### 2026-07-30 — Nextdoor-style sidebar on desktop + more saturated logo colors

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/new/page.tsx`
- `src/components/AppShell.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SiteHeader.tsx`


### 2026-07-30 — Logo v3: fattened letterforms via polygon offset to match reference weight

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-07-30 — Logo v2: pastel translucent letter palette per new reference

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`


### 2026-07-30 — New logo: colorful overlapping DINASTI wordmark, adaptive light/dark SVG + favicon

- `public/logo-dark.svg`
- `public/logo-light.svg`
- `public/logo.svg`
- `src/app/icon.svg`
- `src/app/login/page.tsx`
- `src/components/SiteHeader.tsx`


### 2026-07-29 — Split app shell: sticky full-height map beside feed, stat-chip pulse, elevated cards on warm background; seed centered on Aurora CO

- `scripts/demo-seed-large.sql`
- `scripts/generate-demo-seed.mjs`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/components/SiteHeader.tsx`


### 2026-07-29 — Redesign feed: neighborhood map (Leaflet/OSM), pulse header, reach zones, story-beat cards, avatars; location picker in wizard; seed pins

- `docs/DATA_MODEL.md`
- `docs/UX_SPEC.md`
- `package-lock.json`
- `package.json`
- `scripts/demo-seed-large.sql`
- `scripts/generate-demo-seed.mjs`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/components/MapPicker.tsx`
- `src/components/NeighborhoodMap.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0009_project_location.sql`


### 2026-07-29 — Fix demo seed owner rotation so projects spread across all three neighborhoods

- `scripts/demo-seed-large.sql`
- `scripts/generate-demo-seed.mjs`


### 2026-07-29 — Add large demo seed generator: 100 users across 3 neighborhoods and 2 cities, 30 projects using help/reach

- `scripts/demo-seed-large.sql`
- `scripts/generate-demo-seed.mjs`


### 2026-07-29 — Add help kind + reach (neighborhood/city/global, RLS-enforced) and rebuild create flow as a 4-step wizard

- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/UX_SPEC.md`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/lib/projects.ts`
- `supabase/migrations/0008_help_and_reach.sql`


### 2026-07-29 — Add demo seed script: six neighbors, three weeks of simulated activity across the full loop

- `scripts/demo-seed.sql`


### 2026-07-28 — Add neighborhood scoping (PostGIS) + realtime: hard RLS boundary, /neighborhood picker with geolocation, live-updating feed

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `src/app/neighborhood/LocateButton.tsx`
- `src/app/neighborhood/actions.ts`
- `src/app/neighborhood/page.tsx`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/components/LiveRefresh.tsx`
- `supabase/migrations/0007_neighborhoods.sql`


### 2026-07-28 — Add project history timeline: The story so far - idea, day-clustered stars, joins, confirmed contributions, events, completion

- `docs/PRD.md`
- `docs/ROADMAP.md`
- `docs/UX_SPEC.md`
- `src/app/projects/[id]/page.tsx`
- `src/lib/projects.ts`


### 2026-07-28 — Add events + RSVPs: founder plans time/place, neighbors signal I'm-in; no no-show data by design; Happening-soon strip on feed

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/lib/projects.ts`
- `supabase/migrations/0006_events.sql`


### 2026-07-28 — Revoke reconcile_contributions execute from anon (Supabase default-privilege hygiene)

- `supabase/migrations/0005_contributions.sql`


### 2026-07-28 — Add contributions + attestations trust layer: logged -> accepted -> confirmed with co-attestation, RLS anti-self-crediting, 7-day founder bypass

- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `package-lock.json`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/lib/projects.ts`
- `supabase/migrations/0005_contributions.sql`


### 2026-07-28 — Docs v2 for project pivot; add AI talk-it-out idea shaping (Claude + voice input)

- `.env.example`
- `README.md`
- `docs/ARCHITECTURE.md`
- `docs/CONCEPT.md`
- `docs/DATA_MODEL.md`
- `docs/PRD.md`
- `docs/ROADMAP.md`
- `docs/UX_SPEC.md`
- `package-lock.json`
- `package.json`
- `src/app/api/shape-idea/route.ts`
- `src/app/projects/new/IdeaForm.tsx`
- `src/app/projects/new/page.tsx`


### 2026-07-04 — Pivot to joinable projects: rename goals to projects, add stars + request/approve memberships, friendlier UX

- `.claude/launch.json`
- `scripts/db-apply.mjs`
- `src/app/goals/[id]/page.tsx`
- `src/app/goals/actions.ts`
- `src/app/goals/new/page.tsx`
- `src/app/layout.tsx`
- `src/app/login/page.tsx`
- `src/app/page.tsx`
- `src/app/projects/[id]/page.tsx`
- `src/app/projects/actions.ts`
- `src/app/projects/new/page.tsx`
- `src/components/SiteHeader.tsx`
- `src/lib/goals.ts`
- `src/lib/projects.ts`
- `supabase/migrations/0002_rename_goals_to_projects.sql`
- `supabase/migrations/0003_stars.sql`
- `supabase/migrations/0004_memberships.sql`


### 2026-06-05 — Add Goals feature: profiles+goals schema with RLS, create/feed/detail, state transitions

- `src/app/goals/[id]/page.tsx`
- `src/app/goals/actions.ts`
- `src/app/goals/new/page.tsx`
- `src/app/page.tsx`
- `src/components/ConfirmSubmit.tsx`
- `src/components/SiteHeader.tsx`
- `src/lib/goals.ts`
- `supabase/migrations/0001_profiles_and_goals.sql`


### 2026-06-05 — Harden auth: forward root ?code= to /auth/confirm

- `src/lib/supabase/proxy.ts`


### 2026-06-05 — Use peoplearound logo on login and home pages

- `public/logo.png`
- `src/app/login/page.tsx`
- `src/app/page.tsx`


### 2026-06-05 — Make commit-version robust for CLI deploys; wire Vercel deploy into ship

- `.gitignore`
- `.vercelignore`
- `next.config.ts`
- `scripts/ship.mjs`


### 2026-06-05 — Fix ship changed-files parsing (clean paths)

- `progress.md`
- `scripts/ship.mjs`


### 2026-06-05 — Add ship automation: progress + commit + push + deploy

- `package.json`
- `progress.md`
- `scripts/ship.mjs`


### 2026-06-05 — Initial webapp scaffold + Supabase auth

**Initial webapp scaffold + Supabase auth.**

- Scaffolded Next.js 16 (App Router, TypeScript, Tailwind v4) into the repo, preserving the existing product `docs/`.
- Added Supabase auth via `@supabase/ssr`:
  - Browser client (`src/lib/supabase/client.ts`) and server client (`src/lib/supabase/server.ts`, async `cookies()`).
  - Session refresh + route protection in `src/proxy.ts` (Next 16 renamed `middleware` → `proxy`).
- Built the auth flow:
  - `/login` — email/password sign-in & sign-up, plus magic-link, via server actions.
  - `/auth/confirm` — verifies email confirmation / magic links (`token_hash` and PKCE `code`).
  - Protected `/` home with sign-out.
- **Commit version on the login page**: footer shows `vX.Y.Z · <commit>`, injected at build time in `next.config.ts` (Vercel `VERCEL_GIT_COMMIT_SHA` or local git).
- Env handling: real values in gitignored `.env.local`; `.env.example` committed as a template. Secret key kept server-side only, never committed.
