import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { buildCsp, cspHeaderName } from "@/lib/csp";
import { verifiedClaims } from "@/lib/supabase/claims";
import { printedCode, whereToSend } from "@/lib/qr";
import { SITE_URL } from "@/lib/site";

/**
 * Refreshes the Supabase auth session on every request and enforces route
 * protection. Runs inside `src/proxy.ts` (Next.js 16's renamed middleware).
 *
 * Unauthenticated users are redirected to /login for any non-public route.
 *
 * This is also where the Content Security Policy is minted, because a nonce
 * has to be generated per request and reach the renderer on the request's own
 * headers — Next reads it from there and stamps every script it emits.
 */
export async function updateSession(request: NextRequest) {
  // An emailed sign-in or confirmation link can come back to another of this
  // site's addresses than the one it was asked from (the auth service falls
  // back to its own Site URL when it does not recognise the one requested).
  // The browser's half of the handshake, a cookie, lives on the address the
  // person was using, so the code is worthless here: hand it over there.
  {
    const here = request.nextUrl;
    const home = new URL(SITE_URL);
    const host = request.headers.get("host");
    if (
      process.env.NODE_ENV === "production" &&
      host && host !== home.host &&
      here.searchParams.has("code") &&
      (here.pathname === "/" || here.pathname === "/auth/confirm") &&
      !request.cookies.getAll().some((c) => c.name.includes("-auth-token-code-verifier"))
    ) {
      return NextResponse.redirect(new URL(`/auth/confirm${here.search}`, home), 307);
    }
  }

  // Unpredictable and single-use. crypto.randomUUID is available in both the
  // edge and node runtimes.
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCsp(nonce, process.env.NODE_ENV === "development");
  const cspHeader = cspHeaderName();

  /**
   * Forward the incoming request with the CSP attached.
   *
   * Rebuilt from `request.headers` at each call rather than snapshotted once:
   * Supabase's setAll writes refreshed auth cookies onto the request before
   * re-creating the response, and those live in the cookie header. A stale
   * snapshot would forward the pre-refresh session and silently sign people
   * out on token rotation.
   */
  const forward = () => {
    const headers = new Headers(request.headers);
    headers.set("x-nonce", nonce);
    headers.set(cspHeader, csp);
    return { headers };
  };

  let supabaseResponse = NextResponse.next({ request: forward() });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request: forward() });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: do not run code between createServerClient and this call.
  // Verified locally against the project's signing key (see claims.ts) —
  // the one network trip this used to make on every request is gone. An
  // expired session is still refreshed here, and the new cookie written
  // back through setAll above.
  const claims = await verifiedClaims(supabase);
  const user = claims ? { id: claims.sub } : null;

  const path = request.nextUrl.pathname;

  // If an auth confirmation lands on the root (e.g. Supabase fell back to the
  // Site URL because emailRedirectTo wasn't allowlisted), forward the code to
  // the confirm handler instead of letting the route guard drop it.
  if (path === "/" && request.nextUrl.searchParams.has("code")) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/confirm";
    return NextResponse.redirect(url);
  }

  // A printed QR code (migrations 0073 and 0081): resolved here, before any
  // page, because a redirect decided inside a page is a <meta> tag in a 200
  // once the root loading boundary streams — and a printed code deserves a
  // real 307, which nothing caches. A code with a page of its own falls
  // through to it like any other public route. See src/lib/qr.ts.
  const code = printedCode(path);
  if (code) {
    // The smoke test opens /qr/1 on every deploy; its visits are not interest.
    const smoke = (request.headers.get("user-agent") ?? "").startsWith(
      "peoplearound-smoke",
    );
    const to = await whereToSend(code, !smoke, new URL("/", request.nextUrl.origin).toString());
    if (to) {
      return NextResponse.redirect(to, {
        status: 307,
        headers: { "cache-control": "no-store" },
      });
    }
  }

  const isPublicRoute =
    path.startsWith("/login") ||
    path.startsWith("/auth") ||
    // Marketing landing pages (e.g. "start a club") — shareable while logged out.
    path.startsWith("/start") ||
    // Privacy has to be readable by the people deciding whether to join —
    // a privacy page behind a sign-up wall is worth nothing.
    path === "/privacy" ||
    // The rules, and the way out: the app store links to both, and a person
    // who uninstalled the app has no session.
    path === "/terms" ||
    path === "/delete-account" ||
    // Someone who cannot sign in is, by definition, signed out.
    path === "/reset-password" ||
    // City pages exist to be handed to partners and press; they publish
    // counts only (migration 0043) and name nobody.
    path === "/city" ||
    path.startsWith("/city/") ||
    // Logged-out landing page calls this to register uncovered locations;
    // it validates its own input and only ever touches anon-safe RPCs.
    path === "/api/register-location" ||
    // Vercel Cron hits this with its own bearer token (checked in-route).
    path === "/api/digest" ||
    path === "/api/gardener" ||
    path === "/api/import-city-events" ||
    path === "/api/welcome-neighbors" ||
    path === "/api/crawl-city-events" ||
    // These two were the bug this list exists to prevent. /api/push was
    // missing, so every ten minutes Vercel Cron called it, was answered with
    // a redirect to the login page, and no web push was ever delivered —
    // silently, because a 307 is not an error anybody goes looking for.
    path === "/api/push" ||
    path === "/api/event-reminders" ||
    path === "/api/weekly-insights" ||
    // The mobile app calls this with its access token as a bearer header and
    // no cookie; the route verifies the token itself and refuses anonymous
    // calls with a 401. Left out of this list, the proxy answered the app
    // with a redirect to the login page — a 200 with HTML in it.
    path === "/api/shape-idea" ||
    path === "/api/ask" ||
    path === "/api/delete-account" ||
    // Signed in or not, like the form it mirrors; capped in the database.
    path === "/api/spark" ||
    // The browser posts CSP violations here before any session exists, and
    // does so for logged-out pages too. It stores nothing and answers 204.
    path === "/api/csp-report" ||
    // The service worker's offline fallback. It is fetched and cached with
    // no session, and a fallback that redirects to /login is not a fallback:
    // the one moment it exists for is the moment the network is gone.
    path === "/offline" ||
    // Printed QR codes (migrations 0073 and 0081). Whoever scans one is a
    // stranger with a phone camera: a code that answers with a login page is
    // a dead code. Resolved above; what gets here is a code with a page of
    // its own, which reads no session.
    path.startsWith("/qr/") ||
    // A published event (migration 0074) — the page a flyer's QR points at,
    // its share card, its calendar file and its QR image. A poster whose
    // link asks for a password is a poster nobody acts on. The event's
    // steward chose to publish it, and it shows counts, never names.
    path.startsWith("/e/") ||
    // A published project (migration 0082) — the page a flyer's QR points
    // at, its share card and its QR image. Same rule: counts, never names.
    path.startsWith("/p/") ||
    // A spark (migration 0083): a proposed project at an unguessable address,
    // made by a stranger before signing up or sent to one.
    path.startsWith("/spark/") ||
    // Local visual galleries; the pages themselves 404 in production.
    (process.env.NODE_ENV !== "production" && path.startsWith("/dev"));

  if (!user && !isPublicRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Personal invite links: /login?via=<user id>. Remember who invited this
  // visitor so sign-up can attribute them (profiles.invited_by).
  const via = request.nextUrl.searchParams.get("via");
  if (
    via &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(via)
  ) {
    supabaseResponse.cookies.set("pa-via", via, {
      path: "/",
      maxAge: 1209600, // two weeks
      sameSite: "lax",
    });
  }

  const clan = request.nextUrl.searchParams.get('clan');
  if (clan && /^[a-f0-9]{32}$/i.test(clan)) {
    supabaseResponse.cookies.set('pa-clan', clan.toLowerCase(), { path:'/', maxAge:1209600, sameSite:'lax', httpOnly:true });
  }

  // The browser needs the policy on the response; the renderer needed it on
  // the request. Same string, both places. (The redirects above return no
  // document, so there is nothing for a policy to govern.)
  supabaseResponse.headers.set(cspHeader, csp);
  supabaseResponse.headers.set(
    "Reporting-Endpoints",
    `csp-endpoint="${request.nextUrl.origin}/api/csp-report"`,
  );

  // IMPORTANT: return supabaseResponse as-is to keep cookies in sync.
  return supabaseResponse;
}
