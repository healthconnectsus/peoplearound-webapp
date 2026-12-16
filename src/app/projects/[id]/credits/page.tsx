import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { currentUser } from "@/lib/auth";
import { isUpcomingEvent, type Contribution, type Membership, type Project, type Star } from "@/lib/projects";
import { CreditsReel, type CreditBlock } from "./CreditsReel";

/**
 * /projects/<id>/credits — a finished project rolls its credits.
 *
 * Everyone who built it, by name, the way a film does it. What is on screen
 * is the record the project already keeps: people on the team, and help
 * that a neighbor confirmed. Nothing logged but unconfirmed, nothing
 * counted against anyone else, nobody ranked: teams appear in the order
 * they joined, deeds in the order they happened.
 *
 * Read as the viewer, under the same row-level security as the project
 * page, so it names people only to those who could already see them there.
 */

export const metadata: Metadata = { title: "Credits" };

export default async function CreditsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/projects/${id}/credits`)}`);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createClient();
  // The events are asked for separately because the project read does not say
  // which were called off, and those are not times anybody met.
  const [{ data }, { data: eventRows }] = await Promise.all([
    supabase.rpc("project_detail", { p_id: id }),
    supabase
      .from("events")
      .select("title,starts_at,place")
      .eq("project_id", id)
      .is("cancelled_at", null)
      .order("starts_at"),
  ]);
  const doc = (data ?? {}) as {
    project?: Project | null;
    members?: (Membership & { role?: string })[];
    stars?: Star[];
    contributions?: Contribution[];
    updates?: { photo_url: string | null }[];
  };
  const p = doc.project;
  if (!p) notFound();
  // Credits roll when the thing is done.
  if (p.state !== "completed") redirect(`/projects/${id}`);

  const name = (n?: string | null) => n?.trim() || "A neighbor";
  const founder = name(p.owner?.display_name);
  const team = (doc.members ?? []).filter((m) => m.status === "accepted" && m.user_id !== p.owner_id);
  const co = team.filter((m) => m.role === "co_organizer");
  const crew = team.filter((m) => m.role !== "co_organizer");
  const deeds = (doc.contributions ?? [])
    .filter((c) => c.status === "confirmed")
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
  const held = (eventRows ?? []).filter((e) => !isUpcomingEvent(e.starts_at));
  const places = [...new Set(held.map((e) => e.place).filter(Boolean))].slice(0, 4);
  const stars = (doc.stars ?? []).length;
  const where = [p.neighborhood?.name, p.neighborhood?.city].filter(Boolean).join(", ");
  const month = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const from = month(p.created_at), to = month(p.updated_at);

  const blocks: CreditBlock[] = [
    { kind: "names", role: "An idea by", names: [founder] },
  ];
  if (co.length) blocks.push({ kind: "names", role: "Organized with", names: co.map((m) => name(m.profile?.display_name)) });
  if (crew.length) blocks.push({ kind: "names", role: "Built by", names: crew.map((m) => name(m.profile?.display_name)) });
  if (deeds.length) {
    blocks.push({
      kind: "deeds",
      role: deeds.length === 1 ? "With help from" : "With the help of",
      deeds: deeds.slice(0, 60).map((c) => ({ what: c.description, who: name(c.contributor?.display_name) })),
    });
  }
  if (held.length) {
    blocks.push({
      kind: "names",
      role: held.length === 1 ? "They met once" : `They met ${held.length} times`,
      names: places.length ? places : held.slice(0, 4).map((e) => e.title),
    });
  }
  if (stars) blocks.push({ kind: "names", role: "Cheered on by", names: [`${stars} ${stars === 1 ? "neighbor" : "neighbors"}`] });

  return (
    <CreditsReel
      projectId={p.id}
      title={p.title}
      photoUrl={p.photo_url ?? doc.updates?.find((u) => u.photo_url)?.photo_url ?? null}
      place={where}
      dates={from === to ? to : `${from} to ${to}`}
      blocks={blocks}
    />
  );
}
