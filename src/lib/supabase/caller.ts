import "server-only";
import { createClient as createSupabaseClient, type User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Whoever is calling an API route: the browser arrives with its session in
 * cookies, the mobile app sends the same Supabase access token as a bearer
 * header. Either way the client reads the database as that person, under the
 * same row-level security.
 */
export async function callerOf(request: Request) {
  const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
  const supabase = bearer
    ? createSupabaseClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          global: { headers: { Authorization: `Bearer ${bearer}` } },
          auth: { persistSession: false, autoRefreshToken: false },
        },
      )
    : await createClient();
  const { data } = await supabase.auth.getUser(bearer);
  return { supabase, user: data.user as User | null, bearer: Boolean(bearer) };
}
