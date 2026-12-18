"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deletePerson } from "@/lib/delete-person";

/**
 * Permanently deletes the CALLER'S OWN account. The auth user row is removed
 * via the admin API; every foreign key cascades from there (profile →
 * projects, stars, memberships, contributions, attestations, rsvps, …),
 * and the photos in storage are removed with it.
 * Only ever operates on the authenticated session's own user id.
 */
export async function deleteAccount() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  if (!(await deletePerson(user.id))) {
    redirect(
      `/profile?error=${encodeURIComponent("Couldn't delete the account — please try again.")}`,
    );
  }

  // Clear the local session cookies; the user no longer exists server-side.
  await supabase.auth.signOut();
  redirect(
    `/login?message=${encodeURIComponent("Your account and all of its data have been deleted.")}`,
  );
}
