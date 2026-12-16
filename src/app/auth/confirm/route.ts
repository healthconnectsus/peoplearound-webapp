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
  const raw = searchParams.get("next") ?? "/";
  const next = /^\/(?![\/\\])[^\\\s]*$/.test(raw) ? raw : "/";

  const supabase = await createClient();

  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }

  return NextResponse.redirect(new URL("/auth/auth-code-error", request.url));
}
