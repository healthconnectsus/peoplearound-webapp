"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { readSpark, SPARK_TOKEN } from "@/lib/spark";
import { lightFor, SPARK_FAILED, tidySentence } from "@/lib/spark-light";

/**
 * Lighting a spark and keeping one (migration 0083). Both work from a plain
 * form: no session is needed to light, and keeping sends a newcomer through
 * sign-up and back to the same page.
 */

export type LightState = { error: string; sentence: string } | null;

export async function lightSpark(_: LightState, formData: FormData): Promise<LightState> {
  const sentence = tidySentence(String(formData.get("sentence") ?? ""));
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const lit = await lightFor({
    sentence,
    ip: (await headers()).get("x-forwarded-for"),
    userId: user?.id ?? null,
  });
  if ("failed" in lit) return { error: SPARK_FAILED[lit.failed], sentence };
  // Nothing after this runs: redirect() throws.
  redirect(`/spark/${lit.token}`);
}

export async function keepSpark(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  if (!SPARK_TOKEN.test(token)) redirect("/");
  const here = `/spark/${token}`;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(here)}#join`);

  // A brand-new account has no community yet. The front door sorts that out
  // and, finding this cookie, sends them back here.
  const { data: profile } = await supabase
    .from("profiles")
    .select("neighborhood_id")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile?.neighborhood_id) {
    (await cookies()).set("pa-spark", token, {
      path: "/", maxAge: 900, sameSite: "lax", httpOnly: true,
    });
    redirect("/");
  }

  const raw = String(formData.get("startsAt") ?? "").slice(0, 16);
  const startsAt =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw) && !Number.isNaN(Date.parse(`${raw}:00Z`))
      ? `${raw}:00Z`
      : null;

  const { data: projectId, error } = await supabase.rpc("claim_spark", {
    p_token: token,
    p_starts_at: startsAt,
    p_place: String(formData.get("place") ?? "").trim().slice(0, 200),
  });
  if (error || !projectId) {
    // Somebody else got there first: the page itself says so.
    if ((await readSpark(token))?.claimed_at) redirect(here);
    console.error("spark: could not keep", error);
    const capped = /limit|rate/i.test(error?.message ?? "");
    redirect(`${here}?error=${capped ? "limit" : "snag"}`);
  }

  (await cookies()).delete("pa-spark");
  revalidatePath("/people");
  revalidatePath("/events");
  redirect(`/projects/${projectId}`);
}
