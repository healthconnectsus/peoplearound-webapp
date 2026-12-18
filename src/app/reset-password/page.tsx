import Link from "next/link";
import type { Metadata } from "next";
import { sendReset } from "./actions";

export const metadata: Metadata = {
  title: "Set a new password",
  robots: { index: false },
};

const INPUT =
  "rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-pa-brand dark:border-slate-400 dark:bg-zinc-800";

/**
 * Public. For someone who forgot their password, and for someone who has
 * only ever used the emailed sign-in link and now needs a password for the app.
 */
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string; busy?: string }>;
}) {
  const { sent, error, busy } = await searchParams;
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10">
      <Link href="/login" className="text-sm text-black/50 hover:underline dark:text-white/50">
        ← Peoplearound
      </Link>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Set a new password</h1>
      {sent ? (
        <p role="status" className="mt-4 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
          If that address has an account, a link is on its way. Open it on
          this device, in this browser, within the hour.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[15px] leading-relaxed text-black/60 dark:text-white/60">
            Enter the email address of your account. We&rsquo;ll send a link
            that lets you choose a new password, for the website and the app.
          </p>
          {error ? <p className="mt-3 text-sm text-red-600 dark:text-red-400">Enter a full email address.</p> : null}
          {busy ? <p className="mt-3 text-sm text-red-600 dark:text-red-400">Too many emails were requested just now. Please try again in an hour.</p> : null}
          <form action={sendReset} className="mt-5 flex flex-col gap-3">
            <input type="email" name="email" required autoComplete="email" placeholder="Email address" aria-label="Email address" className={INPUT} />
            <button type="submit" className="rounded-lg bg-pa-brand px-4 py-2.5 text-sm font-medium text-pa-brand-ink transition-colors hover:bg-pa-brand-hover">
              Email me the link
            </button>
          </form>
        </>
      )}
    </main>
  );
}
