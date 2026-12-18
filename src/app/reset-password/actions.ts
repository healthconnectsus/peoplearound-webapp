"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Emails a link that signs the person in and lands them on "choose a new
 * password". The answer is the same whether or not the address has an
 * account, so this cannot be used to find out who is a member.
 */
export async function sendReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  if (!/^\S+@\S+\.\S+$/.test(email)) redirect("/reset-password?error=1");
  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=%2Fsettings%2Fpassword`,
  });
  // Where to land if the link comes back without its own directions.
  (await cookies()).set("pa-next", "/settings/password", {
    path: "/", maxAge: 3600, sameSite: "lax", httpOnly: true,
  });
  redirect(`/reset-password?${/rate limit/i.test(error?.message ?? "") ? "busy=1" : "sent=1"}`);
}
