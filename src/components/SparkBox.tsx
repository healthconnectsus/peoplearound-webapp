"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { createPortal, useFormStatus } from "react-dom";
import { Sparkles } from "lucide-react";
import { lightSpark, type LightState } from "@/app/spark/actions";

/**
 * One sentence in, a whole project out (migration 0083).
 *
 * The only question is the one people can already answer. While the assistant
 * writes, the screen says what it is writing, because eight seconds of
 * spinner feels broken and eight seconds of progress feels like magic.
 */

const IDEAS = [
  "Fix up the empty lot at the end of our street",
  "Teach my neighbors to bake bread on Sundays",
  "A slow Saturday run for people who hate running",
  "Swap the kids' clothes they've outgrown",
];

const STAGES = [
  "Reading your sentence",
  "Finding the project in it",
  "Choosing a first day",
  "Working out who does what",
  "Laying out the flyer",
  "Finding a photo",
];

function Building() {
  const { pending } = useFormStatus();
  if (!pending) return null;
  // On the body, so it covers the whole page wherever the box sits.
  return createPortal(<BuildingScreen />, document.body);
}

function BuildingScreen() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAt((n) => Math.min(n + 1, STAGES.length - 1)), 1700);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[1300] flex flex-col items-center justify-center gap-8 bg-white px-6 text-slate-900 dark:bg-zinc-950 dark:text-white"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img src="/icon.svg" alt="" className="spark-heart h-24 w-24 rounded-3xl" />
      <ul className="flex flex-col gap-3 text-left text-lg">
        {STAGES.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-3 transition-all duration-500 ${
              i > at ? "translate-y-1 opacity-0" : i === at ? "font-semibold" : "opacity-45"
            }`}
          >
            <span aria-hidden className="w-5 text-center text-pa-brand">
              {i < at ? "✓" : i === at ? "•" : ""}
            </span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SparkBox({
  label = "Say it in one sentence",
  hint,
  initial = "",
  autoFocus = false,
}: {
  label?: string;
  hint?: string;
  initial?: string;
  autoFocus?: boolean;
}) {
  const [state, action] = useActionState<LightState, FormData>(lightSpark, null);
  const [value, setValue] = useState(initial);
  const box = useRef<HTMLTextAreaElement>(null);

  return (
    <form action={action} className="text-left">
      <Building />
      <label className="block">
        <span className="text-lg font-bold tracking-tight">{label}</span>
        {hint ? (
          <span className="mt-0.5 block text-sm text-black/60 dark:text-white/60">{hint}</span>
        ) : null}
        <textarea
          ref={box}
          name="sentence"
          required
          minLength={8}
          maxLength={400}
          rows={2}
          autoFocus={autoFocus}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            // It is one sentence: Enter sends it.
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="I wish someone on my street would…"
          className="mt-3 w-full resize-none rounded-xl border border-slate-400 bg-white p-3.5 text-base outline-none transition-colors focus:border-pa-brand dark:border-slate-500 dark:bg-zinc-900"
        />
      </label>
      {state?.error ? (
        <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-300">
          {state.error}
        </p>
      ) : null}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {IDEAS.map((idea) => (
          <button
            key={idea}
            type="button"
            onClick={() => {
              setValue(idea);
              box.current?.focus();
            }}
            className="rounded-full border border-slate-300 px-3 py-1 text-left text-xs text-black/65 transition-colors hover:border-slate-500 hover:text-black dark:border-slate-600 dark:text-white/65 dark:hover:text-white"
          >
            {idea}
          </button>
        ))}
      </div>
      <button
        type="submit"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-pa-brand px-5 py-3 text-base font-semibold text-pa-brand-ink transition-colors hover:bg-pa-brand-hover"
      >
        <Sparkles className="h-5 w-5" strokeWidth={2} aria-hidden />
        Show me how it could happen
      </button>
    </form>
  );
}
