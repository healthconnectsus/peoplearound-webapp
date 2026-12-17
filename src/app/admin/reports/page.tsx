import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { ContentSkeleton } from "@/components/ContentSkeleton";
import { requireAdministrator } from "@/lib/admin";
import { setReportStatus } from "../reportActions";

export const metadata = { title: "Reports" };

const REASONS: Record<string, string> = {
  child_safety: "A child's safety",
  harassment: "Harassment or bullying",
  hate: "Hate",
  sexual: "Sexual content",
  violence: "Violence or threats",
  self_harm: "Self-harm",
  scam: "Scam or fraud",
  impersonation: "Pretending to be someone",
  spam: "Spam",
  other: "Something else",
};

type Report = {
  id: string;
  target_kind: string;
  target_id: string;
  reason: string;
  note: string | null;
  source: string;
  status: string;
  admin_note: string | null;
  created_at: string;
  reviewed_at: string | null;
  reporter: { id: string; display_name: string | null } | null;
};

/** Where an admin goes to look at the reported thing. */
function targetHref(kind: string, id: string): string | null {
  switch (kind) {
    case "person":
      return `/admin/activity?user=${id}`;
    case "project":
    case "idea":
      return `/projects/${id}`;
    case "event":
      return `/events/${id}`;
    case "offer":
      return `/offers`;
    default:
      return null;
  }
}

async function ReportsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const { admin } = await requireAdministrator();
  const { show } = await searchParams;
  const closed = show === "closed";

  let q = admin
    .from("reports")
    .select(
      "id,target_kind,target_id,reason,note,source,status,admin_note,created_at,reviewed_at,reporter:profiles!reports_reporter_id_fkey(id,display_name)",
    )
    .order("created_at", { ascending: false })
    .limit(300);
  q = closed ? q.in("status", ["actioned", "dismissed"]) : q.in("status", ["open", "reviewing"]);
  const { data, error } = await q;

  const rows = ((data ?? []) as unknown as Report[]).sort(
    // A child's safety first, then oldest-waiting first.
    (a, b) =>
      Number(b.reason === "child_safety") - Number(a.reason === "child_safety") ||
      (closed ? 0 : a.created_at.localeCompare(b.created_at)),
  );

  // For reported messages, show the words themselves (service role).
  const messageIds = rows.filter((r) => r.target_kind === "message").map((r) => r.target_id);
  const { data: messages } = messageIds.length
    ? await admin
        .from("messages")
        .select("id,body,sender:profiles!messages_sender_id_fkey(id,display_name)")
        .in("id", messageIds)
    : { data: [] };
  const messageById = new Map(
    ((messages ?? []) as unknown as {
      id: string;
      body: string;
      sender: { id: string; display_name: string | null } | null;
    }[]).map((m) => [m.id, m]),
  );

  return (
    <main className="w-full max-w-3xl flex-1 p-4 lg:py-6 lg:pl-36 lg:pr-8">
      <h1 className="text-3xl font-bold">Reports</h1>
      <p className="mt-1 text-sm">
        <Link href="/admin" className="underline">Back to admin</Link>
        {" · "}
        {closed ? (
          <Link href="/admin/reports" className="underline">Open reports</Link>
        ) : (
          <Link href="/admin/reports?show=closed" className="underline">Closed reports</Link>
        )}
      </p>
      <p className="mt-3 text-sm text-black/60 dark:text-white/60">
        Sent from the apps and the website. A child&rsquo;s safety sorts first.
        Nothing is hidden automatically: remove the thing where it lives, then
        mark the report actioned. Apparent child sexual abuse material must be
        reported to NCMEC (report.cybertip.org).
      </p>

      {error ? (
        <p role="alert" className="mt-4 text-red-600">
          The report queue needs migration 0084 ({error.message}).
        </p>
      ) : null}

      {!error && rows.length === 0 ? (
        <p className="mt-6">{closed ? "No closed reports." : "Nothing waiting. 🎉"}</p>
      ) : null}

      <ul className="mt-5 space-y-3">
        {rows.map((r) => {
          const href = targetHref(r.target_kind, r.target_id);
          const msg = r.target_kind === "message" ? messageById.get(r.target_id) : undefined;
          const urgent = r.reason === "child_safety";
          return (
            <li
              key={r.id}
              className={`rounded-xl border p-4 ${urgent ? "border-red-500 bg-red-50 dark:bg-red-950/30" : ""}`}
            >
              <p className="text-sm font-semibold">
                {urgent ? "⚠️ " : ""}
                {REASONS[r.reason] ?? r.reason} · {r.target_kind}
                {r.status === "reviewing" ? " · reviewing" : ""}
              </p>
              <p className="mt-1 text-xs text-black/60 dark:text-white/60">
                {new Date(r.created_at).toLocaleString("en-US", { timeZone: "UTC" })} UTC · from{" "}
                {r.reporter ? (
                  <Link href={`/admin/activity?user=${r.reporter.id}`} className="underline">
                    {r.reporter.display_name ?? "a neighbor"}
                  </Link>
                ) : (
                  "a deleted account"
                )}{" "}
                · {r.source}
              </p>
              {r.note ? <p className="mt-2 whitespace-pre-wrap text-sm">“{r.note}”</p> : null}
              {msg ? (
                <div className="mt-2 rounded-lg bg-black/5 p-2 text-sm dark:bg-white/10">
                  <p className="text-xs text-black/60 dark:text-white/60">
                    Message by{" "}
                    {msg.sender ? (
                      <Link href={`/admin/activity?user=${msg.sender.id}`} className="underline">
                        {msg.sender.display_name ?? "a neighbor"}
                      </Link>
                    ) : (
                      "a deleted account"
                    )}
                  </p>
                  <p className="whitespace-pre-wrap">{msg.body}</p>
                </div>
              ) : r.target_kind === "message" ? (
                <p className="mt-2 text-xs">The message has since been deleted.</p>
              ) : null}
              {href ? (
                <p className="mt-2 text-sm">
                  <Link href={href} className="underline">Look at the reported {r.target_kind} →</Link>
                </p>
              ) : null}
              <form action={setReportStatus} className="mt-3 flex flex-wrap items-center gap-2">
                <input type="hidden" name="id" value={r.id} />
                <input
                  name="admin_note"
                  defaultValue={r.admin_note ?? ""}
                  placeholder="Note (what you did)"
                  aria-label="Admin note"
                  maxLength={1000}
                  className="min-w-0 flex-1 rounded border bg-transparent p-2 text-sm"
                />
                {(closed ? ["open"] : ["reviewing", "actioned", "dismissed"]).map((s) => (
                  <button key={s} name="status" value={s} className="rounded border px-3 py-2 text-sm capitalize">
                    {s === "open" ? "Reopen" : s}
                  </button>
                ))}
              </form>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default function Page(props: Parameters<typeof ReportsPage>[0]) {
  return (
    <AppShell>
      <Suspense fallback={<ContentSkeleton />}>
        <ReportsPage {...props} />
      </Suspense>
    </AppShell>
  );
}
