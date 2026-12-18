"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

/** Deciding on a report (0084). Each action checks for an admin itself. */

const TABLE: Record<string, string> = {
  event: "events", offer: "offers", update: "project_updates", message: "messages",
};

async function openReport(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: me } = await supabase.from("profiles").select("is_admin").eq("id", user.id).maybeSingle();
  if (!me?.is_admin) redirect("/");
  const admin = createAdminClient();
  if (!admin) redirect("/admin?error=Service+role+not+configured");
  const { data: report } = await admin
    .from("reports").select("id,kind,target_id,target_user")
    .eq("id", String(formData.get("id") ?? "")).maybeSingle();
  if (!report) redirect("/admin?error=That+report+is+gone");
  return { admin, report };
}

async function done(admin: NonNullable<ReturnType<typeof createAdminClient>>, id: string, message: string): Promise<never> {
  await admin.from("reports").update({ handled_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin");
  redirect(`/admin?message=${encodeURIComponent(message)}`);
}

export async function closeReport(formData: FormData) {
  const { admin, report } = await openReport(formData);
  await done(admin, report.id, "Report closed.");
}

export async function removeReported(formData: FormData) {
  const { admin, report } = await openReport(formData);
  const { error } =
    report.kind === "project"
      ? await admin.from("projects").update({ state: "archived" }).eq("id", report.target_id)
      : report.kind === "spark"
        ? await admin.from("sparks").delete().eq("token", report.target_id)
        : TABLE[report.kind]
          ? await admin.from(TABLE[report.kind]).delete().eq("id", report.target_id)
          : { error: new Error("nothing to remove") };
  if (error) redirect("/admin?error=Could+not+remove+it");
  await done(admin, report.id, "Removed, and the report is closed.");
}

export async function suspendReported(formData: FormData) {
  const { admin, report } = await openReport(formData);
  if (!report.target_user) redirect("/admin?error=No+account+to+suspend");
  const { data: target } = await admin.from("profiles").select("is_admin").eq("id", report.target_user).maybeSingle();
  if (target?.is_admin) redirect("/admin?error=That+is+an+admin+account");
  const { error } = await admin.auth.admin.updateUserById(report.target_user, { ban_duration: "87600h" });
  if (error) redirect("/admin?error=Could+not+suspend+the+account");
  await done(admin, report.id, "Account suspended, and the report is closed.");
}
