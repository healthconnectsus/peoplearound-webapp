import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { ConfirmSubmit } from "@/components/ConfirmSubmit";
import { timeAgo } from "@/lib/projects";
import { closeReport, removeReported, suspendReported } from "./reportActions";

/** What neighbors reported from the app (0084), oldest first: each one is somebody waiting. */

const PILL =
  "rounded-lg border border-slate-400 px-4 py-1.5 text-xs font-medium transition-colors hover:bg-black/5 dark:border-slate-400 dark:hover:bg-white/10";
const REASON: Record<string, string> = {
  spam: "Spam or a scam", harassment: "Harassment or hate", unsafe: "Dangerous or illegal",
  sexual: "Sexual content", child_safety: "A child is at risk", other: "Something else",
};
type Row = {
  id: string; kind: string; target_id: string; target_user: string | null; reason: string;
  note: string | null; excerpt: string | null; created_at: string;
  reporter: { display_name: string | null } | null; target: { display_name: string | null } | null;
};

export async function Reports() {
  const admin = createAdminClient();
  if (!admin) return null;
  const { data } = await admin
    .from("reports")
    .select("id,kind,target_id,target_user,reason,note,excerpt,created_at,reporter:profiles!reports_reporter_id_fkey(display_name),target:profiles!reports_target_user_fkey(display_name)")
    .is("handled_at", null).order("created_at").limit(100);
  const rows = ((data ?? []) as unknown as Row[]).sort(
    (a, b) => Number(b.reason === "child_safety") - Number(a.reason === "child_safety"),
  );
  return (
    <section className="mt-8">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-black/60 dark:text-white/60">
        Reports from the app · {rows.length}
      </h2>
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-400 bg-white p-6 text-center text-sm text-black/60 dark:border-slate-500 dark:bg-zinc-900 dark:text-white/60">
          No open reports.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => (
            <li key={r.id} className={`rounded-2xl border bg-white p-4 shadow-sm dark:bg-zinc-900 ${r.reason === "child_safety" ? "border-red-500" : "border-slate-300 dark:border-slate-600"}`}>
              <p className="font-semibold">{REASON[r.reason] ?? r.reason} · {r.kind}</p>
              <p className="text-xs text-black/45 dark:text-white/45">
                About {r.target?.display_name ?? "nobody's account"} · from {r.reporter?.display_name ?? "a deleted account"} · {timeAgo(r.created_at)}
              </p>
              {r.excerpt ? <blockquote className="mt-2 border-l-2 border-slate-300 pl-3 text-sm whitespace-pre-wrap">{r.excerpt}</blockquote> : null}
              {r.note ? <p className="mt-2 text-sm text-black/60 dark:text-white/60">“{r.note}”</p> : null}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {r.kind === "project" || r.kind === "event" ? (
                  <Link href={`/${r.kind}s/${r.target_id}`} className={PILL}>Open it</Link>
                ) : null}
                <form action={closeReport}>
                  <input type="hidden" name="id" value={r.id} />
                  <button type="submit" className={PILL}>✓ Nothing wrong, close</button>
                </form>
                {r.kind !== "person" ? (
                  <form action={removeReported}>
                    <input type="hidden" name="id" value={r.id} />
                    <ConfirmSubmit message={r.kind === "project" ? "Archive this project?" : `Delete this ${r.kind}? This cannot be undone.`} className={PILL}>
                      {r.kind === "project" ? "Archive it" : "Remove it"}
                    </ConfirmSubmit>
                  </form>
                ) : null}
                {r.target_user ? (
                  <form action={suspendReported}>
                    <input type="hidden" name="id" value={r.id} />
                    <ConfirmSubmit message="Suspend this account? They can no longer sign in. Their posts stay until you remove them." className={`${PILL} text-red-600 dark:text-red-400`}>
                      Suspend the account
                    </ConfirmSubmit>
                  </form>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
