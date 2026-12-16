"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SparkBox } from "@/components/SparkBox";

/**
 * The search bar, answered (see /api/ask). Shown above the ordinary matches
 * when what was typed reads like a wish rather than a word.
 *
 * Each question is asked once per tab: the answer is kept in sessionStorage,
 * so going back to the results does not spend another. And when nothing
 * fits, the wish is already one sentence — which is all a spark needs.
 */

type Answer = {
  answer: string;
  picks: { href: string; emoji: string; title: string; meta: string; why: string }[];
};

// One request per question even when React mounts twice.
const inflight = new Map<string, Promise<Answer | { error: string }>>();

function ask(q: string) {
  const key = `pa-ask:${q.toLowerCase()}`;
  try {
    const kept = sessionStorage.getItem(key);
    if (kept) return Promise.resolve(JSON.parse(kept) as Answer);
  } catch {}
  let p = inflight.get(key);
  if (!p) {
    p = fetch("/api/ask", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ q }),
    })
      .then(async (r) => (await r.json()) as Answer | { error: string })
      .then((a) => {
        if (!("error" in a)) {
          try { sessionStorage.setItem(key, JSON.stringify(a)); } catch {}
        }
        return a;
      })
      .catch(() => ({ error: "snag" }))
      .finally(() => inflight.delete(key));
    inflight.set(key, p);
  }
  return p;
}

export function AskAnswer({ q }: { q: string }) {
  const [result, setResult] = useState<Answer | { error: string } | null>(null);

  useEffect(() => {
    let live = true;
    ask(q).then((a) => live && setResult(a));
    return () => { live = false; };
  }, [q]);

  if (!result) {
    return (
      <div role="status" className="mb-7">
        <p className="text-lg font-semibold">Looking through everything nearby…</p>
        <div className="mt-3 flex flex-col gap-2.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-black/[0.06] dark:bg-white/[0.08]" style={{ animationDelay: `${i * 150}ms` }} />
          ))}
        </div>
      </div>
    );
  }

  if ("error" in result) {
    return result.error === "limit" ? (
      <p className="mb-5 text-sm text-black/60 dark:text-white/60">
        You&rsquo;ve asked a lot today, so here are the plain matches.
      </p>
    ) : null;
  }

  const none = result.picks.length === 0;
  return (
    <section className="mb-9" aria-label="What fits">
      <p className="text-xl font-semibold leading-snug">
        {result.answer || "Nothing like that around here yet."}
      </p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {result.picks.map((p, i) => (
          <li key={p.href} className="spark-in" style={{ animationDelay: `${i * 110}ms` }}>
            <Link
              href={p.href}
              className="flex items-start gap-4 rounded-2xl border border-slate-300 bg-white p-4 shadow-sm transition-colors hover:border-pa-brand dark:border-slate-600 dark:bg-zinc-900"
            >
              <span aria-hidden className="text-2xl leading-none">{p.emoji}</span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{p.title}</span>
                {p.meta ? <span className="block text-xs text-black/55 dark:text-white/55">{p.meta}</span> : null}
                <span className="mt-1.5 block text-sm text-pa-brand dark:text-[#7fa7b0]">{p.why}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <details open={none} className="mt-4 rounded-2xl border border-slate-300 bg-white p-4 dark:border-slate-600 dark:bg-zinc-900">
        <summary className="cursor-pointer font-medium">
          {none ? "Be the one who starts it" : "Not quite it? Start your own"}
        </summary>
        <div className="mt-3">
          <SparkBox
            label="Here's your sentence"
            hint="Change it or leave it. The rest gets written for you."
            initial={q}
          />
        </div>
      </details>
    </section>
  );
}
