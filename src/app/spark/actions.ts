"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { ipHash } from "@/lib/frontier";
import { newSparkToken, readSpark, SPARK_TOKEN, writeKit } from "@/lib/spark";

/**
 * Lighting a spark and keeping one (migration 0083). Both work from a plain
 * form: no session is needed to light, and keeping sends a newcomer through
 * sign-up and back to the same page.
 */

const FAILED: Record<string, string> = {
  short: "Tell me a little more. One sentence is plenty.",
  yours: "That's all the sparks for today. Come back tomorrow, or start one by hand.",
  everyone: "A lot of ideas today! Sign in to keep going, or try again tomorrow.",
  declined: "I couldn't find a neighborhood project in that one. Try saying it another way.",
  snag: "Something went wrong on our side. Please try again.",
};

export type LightState = { error: string; sentence: string } | null;

export async function lightSpark(_: LightState, formData: FormData): Promise<LightState> {
  const sentence = String(formData.get("sentence") ?? "").replace(/\s+/g, " ").trim().slice(0, 400);
  const fail = (why: keyof typeof FAILED) => ({ error: FAILED[why], sentence });
  if (sentence.length < 8) return fail("short");

  const admin = createAdminClient();
  if (!admin) return fail("snag");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  const token = newSparkToken();
  const { data: slot, error } = await admin.rpc("reserve_spark", {
    p_token: token,
    p_sentence: sentence,
    p_ip_hash: ipHash(ip),
    p_user: user?.id ?? null,
  });
  if (error) return fail("snag");
  if (slot !== "ok") return fail(slot === "everyone" ? "everyone" : "yours");

  try {
    const kit = await writeKit(sentence);
    if (!kit) return fail("declined");
    const { error: saveError } = await admin.from("sparks").update({ kit }).eq("token", token);
    if (saveError) throw saveError;
  } catch (e) {
    console.error("spark: could not write the kit", e);
    return fail("snag");
  }
  // redirect() throws, so it stays outside the try.
  redirect(`/spark/${token}`);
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
