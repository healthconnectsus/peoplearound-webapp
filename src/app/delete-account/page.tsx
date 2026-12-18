import Link from "next/link";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth";
import { DeleteAccountButton } from "@/app/profile/DeleteAccountButton";

export const metadata: Metadata = {
  title: "Delete your Peoplearound account",
  alternates: { canonical: "/delete-account" },
  description: "How to delete your Peoplearound account and everything in it, from the app or the website.",
};

/** Public, because somebody who uninstalled the app still has to find it. */
export default async function DeleteAccountPage() {
  const user = await currentUser();
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 lg:py-16">
      <Link href="/" className="text-sm text-black/50 hover:underline dark:text-white/50">
        ← Peoplearound
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Delete your Peoplearound account</h1>
      <div className="mt-4 flex flex-col gap-4 text-[15px] leading-relaxed text-black/70 dark:text-white/70">
        {user ? (
          <div className="rounded-2xl border border-red-200 bg-red-50/40 p-5 dark:border-red-900/50 dark:bg-red-950/20">
            <p className="mb-3">You are signed in as {user.email}.</p>
            <DeleteAccountButton />
          </div>
        ) : (
          <p>
            <Link
              href="/login?next=%2Fdelete-account"
              className="inline-block rounded-lg bg-pa-brand px-5 py-2.5 text-sm font-medium text-pa-brand-ink hover:bg-pa-brand-hover"
            >
              Log in to delete your account
            </Link>
          </p>
        )}
        <p>
          <strong>In the app:</strong> open your profile from the picture at the
          top, choose Settings, then &ldquo;Delete my account&rdquo;.
        </p>
        <p>
          <strong>Can&rsquo;t log in?</strong> Write to{" "}
          <a href="mailto:hello@peoplearound.com?subject=Delete%20my%20account" className="underline underline-offset-2">
            hello@peoplearound.com
          </a>{" "}
          from the email address of your account and we will delete it for you.
        </p>
        <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">What is deleted</h2>
        <p>
          Your profile, photos, projects and their events, offers, messages,
          stars, join requests and everything else you wrote. It happens
          immediately and cannot be undone.
        </p>
        <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">What is kept</h2>
        <p>
          If someone reported something you wrote, a copy of the reported words
          is kept, without your account, so that safety decisions can be
          reviewed. Our hosting provider&rsquo;s backups expire on their own.
        </p>
      </div>
    </main>
  );
}
