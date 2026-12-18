import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Handles email confirmation and magic-link verification.
 *
 * Supports both Supabase flows:
 * - token_hash + type  → verifyOtp (recommended email-template flow)
 * - code               → exchangeCodeForSession (default PKCE flow)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  // Internal paths only, the same rule as the sign-in form: anything else
  // would let a crafted link borrow our address to send people elsewhere.
  // A link that came back without its own directions (see the proxy) falls
  // back on where the form that asked for it said to go.
  const raw = searchParams.get("next") ?? request.cookies.get("pa-next")?.value ?? "/";
  const next = /^\/(?![\/\\])[^\\\s]*$/.test(raw) ? raw : "/";

  const supabase = await createClient();
  const arrived = () => {
    const res = NextResponse.redirect(new URL(next, request.url));
    res.cookies.delete("pa-next");
    return res;
  };

  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return arrived();
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return arrived();
  }

  return NextResponse.redirect(new URL("/auth/auth-code-error", request.url));
}
