"use server";

import { revalidatePath } from "next/cache";
import { requireAdministrator } from "@/lib/admin";

/**
 * Working the report queue (migration 0084). Admin only, re-verified on
 * every call by requireAdministrator(). Moving a report records who and when;
 * removing the reported thing is done where it lives (the project page, the
 * activity inspector), deliberately not from here in one click.
 */
const STATUSES = new Set(["open", "reviewing", "actioned", "dismissed"]);

export async function setReportStatus(formData: FormData) {
  const { admin, user } = await requireAdministrator();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const note = String(formData.get("admin_note") ?? "").trim().slice(0, 1000);
  if (!/^[0-9a-f-]{36}$/i.test(id) || !STATUSES.has(status)) return;

  await admin
    .from("reports")
    .update({
      status,
      admin_note: note || null,
      reviewed_by: status === "open" ? null : user.id,
      reviewed_at: status === "open" ? null : new Date().toISOString(),
    })
    .eq("id", id);

  revalidatePath("/admin/reports");
}
