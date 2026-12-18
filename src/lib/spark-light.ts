import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { ipHash } from "@/lib/frontier";
import { newSparkToken, writeKit, type SparkKit } from "@/lib/spark";

/** One sentence in, one stored spark out. Shared by the form and the app's API. */

export const SPARK_FAILED = {
  short: "Tell me a little more. One sentence is plenty.",
  yours: "That's all the sparks for today. Come back tomorrow, or start one by hand.",
  everyone: "A lot of ideas today! Sign in to keep going, or try again tomorrow.",
  declined: "I couldn't find a neighborhood project in that one. Try saying it another way.",
  snag: "Something went wrong on our side. Please try again.",
} as const;
export type SparkFailure = keyof typeof SPARK_FAILED;

export const tidySentence = (raw: string) => raw.replace(/\s+/g, " ").trim().slice(0, 400);

export async function lightFor(from: {
  sentence: string;
  /** The x-forwarded-for header, as it came. */
  ip: string | null;
  userId: string | null;
}): Promise<{ token: string; kit: SparkKit } | { failed: SparkFailure }> {
  const sentence = tidySentence(from.sentence);
  if (sentence.length < 8) return { failed: "short" };
  const admin = createAdminClient();
  if (!admin) return { failed: "snag" };

  const token = newSparkToken();
  const { data: slot, error } = await admin.rpc("reserve_spark", {
    p_token: token,
    p_sentence: sentence,
    p_ip_hash: ipHash(from.ip?.split(",")[0]?.trim() || "unknown"),
    p_user: from.userId,
  });
  if (error) return { failed: "snag" };
  if (slot !== "ok") return { failed: slot === "everyone" ? "everyone" : "yours" };

  try {
    const kit = await writeKit(sentence);
    if (!kit) return { failed: "declined" };
    const { error: saveError } = await admin.from("sparks").update({ kit }).eq("token", token);
    if (saveError) throw saveError;
    return { token, kit };
  } catch (e) {
    console.error("spark: could not write the kit", e);
    return { failed: "snag" };
  }
}
