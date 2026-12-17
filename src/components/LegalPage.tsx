import Link from "next/link";

/**
 * The frame the public policy pages share (terms, child safety, account
 * deletion): a back link, a title, a lead paragraph, sections, and the
 * footnote that the page describes the product as it behaves today.
 * Same look as /privacy.
 */
export function LegalPage({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead: React.ReactNode;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 lg:py-16">
      <Link href="/" className="text-sm text-black/50 hover:underline dark:text-white/50">
        ← Peoplearound
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-black/60 dark:text-white/60">{lead}</p>
      {children}
      <p className="mt-10 border-t border-slate-300 pt-4 text-xs text-black/40 dark:border-slate-600 dark:text-white/40">
        Last updated {updated}. See also{" "}
        <Link href="/privacy" className="underline underline-offset-2">Privacy</Link>,{" "}
        <Link href="/terms" className="underline underline-offset-2">Terms</Link>,{" "}
        <Link href="/child-safety" className="underline underline-offset-2">Child safety</Link> and{" "}
        <Link href="/delete-account" className="underline underline-offset-2">Deleting your account</Link>.
      </p>
    </main>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-8 scroll-mt-20">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-2 flex flex-col gap-3 text-[15px] leading-relaxed text-black/70 dark:text-white/70">
        {children}
      </div>
    </section>
  );
}

export const CONTACT_EMAIL = "hello@peoplearound.com";

export function ContactLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
      {CONTACT_EMAIL}
    </a>
  );
}
