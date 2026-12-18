"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function setPassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) redirect("/settings/password?error=short");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=%2Fsettings%2Fpassword");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    redirect(`/settings/password?error=${/different|same/i.test(error.message) ? "same" : /weak|should/i.test(error.message) ? "weak" : "snag"}`);
  }
  redirect("/settings/password?done=1");
}
