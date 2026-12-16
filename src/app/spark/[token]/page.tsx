import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { Flyer } from "@/components/Flyer";
import { SubmitButton } from "@/components/SubmitButton";
import { currentUser } from "@/lib/auth";
import { eventWhen } from "@/lib/events";
import { flyerQr } from "@/lib/flyer";
import { categoryMeta } from "@/lib/projects";
import { readSpark, sparkUrl } from "@/lib/spark";
import { createAdminClient } from "@/lib/supabase/admin";
import { keepSpark } from "../actions";

/**
 * /spark/<token> — a project that does not exist yet, whole.
 *
 * Works signed out, because it is either the first thing a stranger sees us
 * do for them, or a page somebody made for an organizer and sent. Unlisted
 * and never indexed. The code on the flyer already works: it opens this
 * page now and the project once somebody keeps it, so a flyer printed from
 * here does not die on sign-up.
 */

type Props = {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
};

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const kit = (await readSpark((await params).token))?.kit;
  return {
    title: kit?.title ?? "An idea",
    description: kit?.flyer.subline,
    robots: { index: false, follow: false },
    // The address is the key to the page; do not hand it to the photo host.
    referrer: "same-origin",
  };
}

export default async function SparkPage({ params, searchParams }: Props) {
  const { token } = await params;
  const { error } = await searchParams;
  const spark = await readSpark(token);
  if (!spark?.kit) notFound();
  const { kit } = spark;
  const user = await currentUser();

  // Kept already: the link leads to the real thing from now on.
  if (spark.claimed_at) {
    if (spark.project_id && user) redirect(`/projects/${spark.project_id}`);
    const { data: p } = spark.project_id
      ? await createAdminClient()!.from("projects").select("share_code").eq("id", spark.project_id).maybeSingle()
      : { data: null };
    if (p?.share_code) redirect(`/p/${p.share_code}`);
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
        <img src="/logo.svg" alt="Peoplearound" className="h-12 w-auto" />
        <h1 className="text-2xl font-extrabold">{kit.title}</h1>
        <p className="text-black/60 dark:text-white/60">
          A neighbor picked this up and it&rsquo;s on its way. Join to see where it stands.
        </p>
        <Link
          href={spark.project_id ? `/login?next=${encodeURIComponent(`/projects/${spark.project_id}`)}` : "/login"}
          className="rounded-lg bg-pa-brand px-6 py-3 font-medium text-pa-brand-ink hover:bg-pa-brand-hover"
        >
          Take me there
        </Link>
      </main>
    );
  }

  const url = sparkUrl(token);
  const cat = categoryMeta(kit.category);
  const when = eventWhen(`${kit.event.starts_at}:00Z`, null);
  const reveal = (i: number) => ({ animationDelay: `${i * 140}ms` });
  const people = kit.jobs.reduce((n, j) => n + j.needed, 0);

  return (
    <div className="pb-32">
      <header className="relative flex min-h-[46vh] items-end overflow-hidden bg-pa-navy text-white">
        {kit.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- Unsplash, hotlinked as their guidelines ask
          <img src={kit.photo.url} alt="" className="spark-zoom absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="pa-gradient absolute inset-0" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
        <Link href="/" className="absolute left-5 top-5 z-10">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
          <img src="/logo-dark.svg" alt="Peoplearound" className="h-10 w-auto" />
        </Link>
        <div className="relative mx-auto w-full max-w-5xl px-5 pb-8 pt-24">
          <p className="spark-in text-sm font-medium text-white/85" style={reveal(0)}>
            {cat.emoji} {cat.label}
            {kit.when_text ? ` · ${kit.when_text}` : ""}
          </p>
          <h1 className="spark-in mt-2 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl" style={reveal(1)}>
            {kit.title}
          </h1>
          <p className="spark-in mt-3 max-w-2xl text-lg text-white/90" style={reveal(2)}>
            {kit.flyer.subline}
          </p>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-5xl gap-8 px-5 pt-8 lg:grid-cols-[1fr_400px]">
        <div className="flex min-w-0 flex-col gap-8">
          <p className="spark-in rounded-xl bg-black/[0.04] px-4 py-3 text-sm text-black/65 dark:bg-white/[0.06] dark:text-white/65" style={reveal(3)}>
            This is a proposal. Nothing is published and nobody has been told.
            Keep it and it&rsquo;s yours to change, down to the last word.
          </p>

          <section className="spark-in" style={reveal(4)}>
            <h2 className="text-xl font-bold">The idea</h2>
            <p className="mt-2 whitespace-pre-line text-[17px] leading-relaxed text-black/80 dark:text-white/80">
              {kit.description}
            </p>
          </section>

          <section className="spark-in" style={reveal(5)}>
            <h2 className="text-xl font-bold">The first day</h2>
            <div className="mt-3 rounded-2xl border border-slate-300 bg-white p-5 dark:border-slate-600 dark:bg-zinc-900">
              <p className="font-semibold text-pa-brand dark:text-[#7fa7b0]">{when}</p>
              <p className="mt-1 text-lg font-bold">{kit.event.title}</p>
              <p className="mt-0.5 text-sm text-black/55 dark:text-white/55">
                📍 {kit.event.place || "Place to be decided"}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-black/75 dark:text-white/75">
                {kit.event.description}
              </p>
            </div>
          </section>

          {kit.jobs.length ? (
            <section className="spark-in" style={reveal(6)}>
              <h2 className="text-xl font-bold">
                {people === 1 ? "One person" : `${people} people`} could make it happen
              </h2>
              <ul className="mt-3 flex flex-col gap-2.5">
                {kit.jobs.map((j) => (
                  <li key={j.title} className="flex items-start gap-4 rounded-2xl border border-slate-300 bg-white p-4 dark:border-slate-600 dark:bg-zinc-900">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{j.title}</span>
                      <span className="block text-sm text-black/60 dark:text-white/60">{j.detail}</span>
                    </span>
                    {/* Empty chairs: the shape of who is missing. */}
                    <span className="flex shrink-0 -space-x-2 pt-0.5" role="img" aria-label={`${j.needed} needed`}>
                      {Array.from({ length: Math.min(j.needed, 4) }, (_, i) => (
                        <span key={i} className="h-8 w-8 rounded-full border-2 border-dashed border-slate-400 bg-white dark:bg-zinc-900" />
                      ))}
                      {j.needed > 4 ? <span className="self-center pl-3.5 text-xs font-medium">+{j.needed - 4}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="spark-in" style={reveal(7)}>
            <h2 className="text-xl font-bold">The message to send</h2>
            <blockquote className="mt-3 rounded-2xl rounded-bl-sm bg-pa-brand px-5 py-4 text-[16px] leading-relaxed text-pa-brand-ink">
              {kit.message}
              <span className="mt-2 block break-all text-sm opacity-80">{url.replace(/^https?:\/\//, "")}</span>
            </blockquote>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <CopyButton
                text={`${kit.message}\n${url}`}
                label="Copy the message"
                className="rounded-lg border border-slate-400 px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              />
              <span className="text-xs text-black/55 dark:text-white/55">
                Made this for someone else? Send it to them. Whoever keeps it runs it.
              </span>
            </div>
          </section>
        </div>

        <aside className="spark-in min-w-0 lg:sticky lg:top-6 lg:self-start" style={reveal(6)}>
          <h2 className="mb-3 text-xl font-bold lg:sr-only">The flyer</h2>
          <div className="overflow-hidden rounded-xl border border-slate-300 shadow-xl dark:border-slate-600 lg:rotate-1">
            <Flyer
              copy={kit.flyer}
              style={kit.flyer.style}
              eyebrow="On your street"
              kind={`${cat.emoji} ${cat.label}`}
              nextUp={{ title: kit.event.title, when, place: kit.event.place || null }}
              team={1}
              url={url}
              qrSvg={flyerQr(url, kit.flyer.style)}
              photoUrl={kit.photo?.url ?? null}
            />
          </div>
          <p className="mt-3 text-center text-xs text-black/55 dark:text-white/55">
            The code already works. Point your phone at it.
          </p>
          {kit.photo ? (
            <p className="mt-1 text-center text-[11px] text-black/45 dark:text-white/45">
              Photo by{" "}
              <a href={kit.photo.credit_url} target="_blank" rel="noopener noreferrer" className="underline">{kit.photo.credit_name}</a>{" "}
              on{" "}
              <a href="https://unsplash.com/?utm_source=peoplearound&utm_medium=referral" target="_blank" rel="noopener noreferrer" className="underline">Unsplash</a>
            </p>
          ) : null}
        </aside>
      </main>

      <form
        action={keepSpark}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-300 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-zinc-950/95"
      >
        <input type="hidden" name="token" value={token} />
        {error ? (
          <p role="alert" className="mx-auto max-w-5xl px-5 pt-2 text-sm text-red-700 dark:text-red-300">
            {error === "limit"
              ? "You've started a lot today. Come back for this one tomorrow; it will wait."
              : "That didn't work. Please try again."}
          </p>
        ) : null}
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3">
          {user ? (
            <>
              <input
                type="datetime-local"
                name="startsAt"
                defaultValue={kit.event.starts_at}
                aria-label="When the first day is"
                className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-transparent px-3 py-2.5 text-sm dark:[color-scheme:dark] sm:flex-none"
              />
              <input
                name="place"
                defaultValue={kit.event.place}
                maxLength={200}
                placeholder="Where? You can decide later"
                aria-label="Where the first day is"
                className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-transparent px-3 py-2.5 text-sm"
              />
            </>
          ) : (
            <>
              <input type="hidden" name="startsAt" value={kit.event.starts_at} />
              <input type="hidden" name="place" value={kit.event.place} />
              <p className="hidden flex-1 text-sm text-black/65 dark:text-white/65 sm:block">
                Free, and it takes an email address. This page waits for you.
              </p>
            </>
          )}
          <SubmitButton
            pendingLabel="Making it real…"
            className="w-full rounded-lg bg-pa-brand px-7 py-3 text-base font-semibold text-pa-brand-ink transition-colors hover:bg-pa-brand-hover sm:w-auto"
          >
            Keep it, make it real
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
