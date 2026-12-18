import { NextResponse } from "next/server";
import { callerOf } from "@/lib/supabase/caller";
import { deletePerson } from "@/lib/delete-person";

/**
 * POST /api/delete-account — the app's "Delete my account". Bearer only: a
 * cookie would let another site's form end somebody's account.
 */
export async function POST(request: Request) {
  const { user, bearer } = await callerOf(request);
  if (!user || !bearer) return NextResponse.json({ error: "signed-out" }, { status: 401 });
  return (await deletePerson(user.id))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "snag" }, { status: 500 });
}
