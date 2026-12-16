"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, RotateCcw, X } from "lucide-react";

/**
 * The reel. It is an ordinary page that scrolls itself: take the wheel, a
 * finger or the arrow keys and it is yours, press play and it carries on
 * from there. Someone who asked their device for less motion gets the same
 * page standing still, with the play button there if they want it.
 */

export type CreditBlock =
  | { kind: "names"; role: string; names: string[] }
  | { kind: "deeds"; role: string; deeds: { what: string; who: string }[] };

const SPEED = 62; // pixels a second: a name stays up for about ten

export function CreditsReel({
  projectId, title, photoUrl, place, dates, blocks,
}: {
  projectId: string;
  title: string;
  photoUrl: string | null;
  place: string;
  dates: string;
  blocks: CreditBlock[];
}) {
  const reel = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  // Hold on the title for a breath, then roll.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setPlaying(true), 3200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = reel.current;
    if (!playing || !el) return;
    let frame = 0, last = performance.now(), y = el.scrollTop;
    const step = (now: number) => {
      // A tab left in the background must not jump on return.
      y += (SPEED * Math.min(now - last, 100)) / 1000;
      last = now;
      el.scrollTop = y;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setPlaying(false);
        setEnded(true);
        return;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const replay = useCallback(() => {
    reel.current?.scrollTo({ top: 0 });
    setEnded(false);
    setPlaying(true);
  }, []);
  const take = () => setPlaying(false);

  return (
    <div className="fixed inset-0 z-[1100] bg-[#0c1116] text-white">
      <div
        ref={reel}
        tabIndex={0}
        aria-label={`Credits for ${title}`}
        onWheel={take}
        onTouchMove={take}
        onKeyDown={(e) => {
          if (e.key === " ") {
            e.preventDefault();
            if (ended) replay();
            else setPlaying((p) => !p);
          } else if (/^(Arrow|Page|Home|End)/.test(e.key)) take();
        }}
        className="credits-reel h-full overflow-y-auto overscroll-contain outline-none"
      >
        <section className="relative flex min-h-full flex-col items-center justify-center overflow-hidden px-6 text-center">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- the project's own photo
            <img src={photoUrl} alt="" className="spark-zoom absolute inset-0 h-full w-full object-cover opacity-45" />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1116]/60 via-transparent to-[#0c1116]" />
          <h1 className="credits-title relative max-w-4xl text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-7xl">
            {title}
          </h1>
          <p className="credits-title relative mt-6 text-lg text-white/75" style={{ animationDelay: "900ms" }}>
            {place ? `Made in ${place}` : "Made by neighbors"}
          </p>
        </section>

        <div className="mx-auto flex max-w-3xl flex-col items-center gap-24 px-6 py-24 text-center">
          {blocks.map((b) => (
            <section key={b.role} className="w-full">
              <h2 className="text-base text-white/55">{b.role}</h2>
              {b.kind === "names" ? (
                <ul className="mt-4 flex flex-col gap-2 text-3xl font-semibold sm:text-4xl">
                  {b.names.map((n, i) => <li key={`${n}-${i}`}>{n}</li>)}
                </ul>
              ) : (
                <ul className="mt-8 flex flex-col gap-6">
                  {b.deeds.map((d, i) => (
                    <li key={i} className="grid gap-0.5 sm:grid-cols-2 sm:gap-8">
                      <span className="text-white/70 sm:text-right">{d.what}</span>
                      <span className="text-xl font-semibold sm:text-left">{d.who}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="text-lg text-white/60">{dates}</p>
        </div>

        <section className="flex min-h-full flex-col items-center justify-center gap-7 px-6 text-center">
          <p className="max-w-xl text-3xl font-semibold leading-snug sm:text-4xl">
            It exists because they showed up.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
          <img src="/logo-dark.svg" alt="Peoplearound" className="h-14 w-auto" />
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={replay} className="flex items-center gap-2 rounded-lg border border-white/35 px-5 py-2.5 text-sm font-medium hover:bg-white/10">
              <RotateCcw className="h-4 w-4" aria-hidden /> Watch again
            </button>
            <Link href={`/projects/${projectId}`} className="rounded-lg bg-pa-brand px-5 py-2.5 text-sm font-medium text-pa-brand-ink hover:bg-pa-brand-hover">
              Back to the project
            </Link>
          </div>
        </section>
      </div>

      <div className="absolute right-3 top-3 flex gap-1">
        {!ended ? (
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="rounded-full p-3 text-white/70 hover:bg-white/10 hover:text-white">
            {playing ? <Pause className="h-6 w-6" aria-hidden /> : <Play className="h-6 w-6" aria-hidden />}
          </button>
        ) : null}
        <Link href={`/projects/${projectId}`} aria-label="Close" className="rounded-full p-3 text-white/70 hover:bg-white/10 hover:text-white">
          <X className="h-6 w-6" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
