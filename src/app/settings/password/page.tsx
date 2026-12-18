import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { setPassword } from "./actions";

export const metadata = { title: "Choose a password" };

const WHY: Record<string, string> = {
  short: "Use at least 8 characters.",
  same: "That is your current password. Choose a different one.",
  weak: "That password is too easy to guess. Try a longer one.",
  snag: "Couldn't save it. Please try again.",
};

/**
 * Where the emailed reset link lands, already signed in. Deliberately bare
 * (no app frame): it is one decision, often made on a phone.
 */
export default async function PasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ done?: string; error?: string }>;
}) {
  const { done, error } = await searchParams;
  const user = await currentUser();
  if (!user) redirect("/reset-password");
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10">
      <h1 className="text-2xl font-extrabold tracking-tight">Choose a password</h1>
      <p className="mt-2 text-sm text-black/60 dark:text-white/60">For {user.email}</p>
      {done ? (
        <>
          <p role="status" className="mt-4 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            Saved. Use this password to sign in on the website and in the app.
          </p>
          <Link href="/" className="mt-4 self-start rounded-lg bg-pa-brand px-5 py-2.5 text-sm font-medium text-pa-brand-ink hover:bg-pa-brand-hover">
            Continue to Peoplearound
          </Link>
        </>
      ) : (
        <form action={setPassword} className="mt-5 flex flex-col gap-3">
          {error ? <p className="text-sm text-red-600 dark:text-red-400">{WHY[error] ?? WHY.snag}</p> : null}
          <input
            type="password" name="password" required minLength={8} autoComplete="new-password"
            placeholder="New password, at least 8 characters" aria-label="New password"
            className="rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-sm outline-none focus:border-pa-brand dark:border-slate-400 dark:bg-zinc-800"
          />
          <button type="submit" className="rounded-lg bg-pa-brand px-4 py-2.5 text-sm font-medium text-pa-brand-ink transition-colors hover:bg-pa-brand-hover">
            Save password
          </button>
        </form>
      )}
    </main>
  );
}
