import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Ends an account for good. Every row cascades from the auth user; files in
 * storage do not, so their folders are emptied first — the privacy page
 * promises the photos go too.
 */
export async function deletePerson(userId: string): Promise<boolean> {
  const admin = createAdminClient();
  if (!admin) return false;
  for (const bucket of ["profiles", "projects"]) {
    for (;;) {
      const { data, error } = await admin.storage.from(bucket).list(userId, { limit: 100 });
      if (error) return false;
      if (!data?.length) break;
      const { data: gone, error: removeError } = await admin.storage
        .from(bucket)
        .remove(data.map((f) => `${userId}/${f.name}`));
      if (removeError) return false;
      if (!gone?.length) break;
    }
  }
  const { error } = await admin.auth.admin.deleteUser(userId);
  return !error;
}
