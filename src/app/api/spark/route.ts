import { NextResponse } from "next/server";
import { callerOf } from "@/lib/supabase/caller";
import { lightFor, SPARK_FAILED } from "@/lib/spark-light";
import { sparkUrl } from "@/lib/spark";

/**
 * POST /api/spark { sentence } — the app's way to light a spark, signed in or
 * not. Same daily limits as the website; keeping it is claim_spark() in the
 * database, called by the app as the person.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { sentence?: unknown } | null;
  const { user } = await callerOf(request);
  const lit = await lightFor({
    sentence: String(body?.sentence ?? ""),
    ip: request.headers.get("x-forwarded-for"),
    userId: user?.id ?? null,
  });
  if ("failed" in lit) {
    const status = { short: 400, yours: 429, everyone: 429, declined: 422, snag: 502 }[lit.failed];
    return NextResponse.json({ error: SPARK_FAILED[lit.failed] }, { status });
  }
  return NextResponse.json({ token: lit.token, kit: lit.kit, url: sparkUrl(lit.token) });
}
