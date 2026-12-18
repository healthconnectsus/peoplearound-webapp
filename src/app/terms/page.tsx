import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
  description:
    "The rules for using Peoplearound on the web and in the app: who can join, what is not allowed, and how to report it.",
};

/**
 * The rules, for the website and the app. Public. The app records agreement
 * to the version below (terms_acceptances, migration 0084): when a change
 * matters, change it here and TERMS_VERSION in the app together.
 */
const VERSION = "2026-12";

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-8 scroll-mt-6">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-2 flex flex-col gap-3 text-[15px] leading-relaxed text-black/70 dark:text-white/70">
        {children}
      </div>
    </section>
  );
}

const MAIL = (
  <a href="mailto:hello@peoplearound.com" className="underline underline-offset-2">
    hello@peoplearound.com
  </a>
);

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 lg:py-16">
      <Link href="/" className="text-sm text-black/50 hover:underline dark:text-white/50">
        ← Peoplearound
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Terms</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-black/60 dark:text-white/60">
        Peoplearound is where neighbors start things together. These are the
        rules for using it, on the website and in the app. By creating an
        account you agree to them.
      </p>

      <Section title="Who can join">
        <p>
          You must be 18 or older to have an account. Children are welcome at
          projects with a parent or guardian, who holds the account and is
          responsible for them.
        </p>
        <p>One person, one account, as yourself. Keep your password to yourself.</p>
      </Section>

      <Section title="What you post">
        <p>
          What you write and the photos you add stay yours. You let
          Peoplearound store them and show them to the people you chose to
          share them with. Only post what you have the right to post.
        </p>
      </Section>

      <Section title="What is not allowed">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Harassing, threatening, stalking or humiliating anyone.</li>
          <li>Hate toward people for who they are.</li>
          <li>Sexual content of any kind.</li>
          <li>Violence, illegal activity, or encouraging either.</li>
          <li>Sharing someone else&rsquo;s private details, such as a home address.</li>
          <li>Pretending to be someone you are not, scams, spam and advertising.</li>
          <li>Breaking, scraping or overloading the service.</li>
        </ul>
      </Section>

      <Section id="child-safety" title="Child safety">
        <p>
          Peoplearound has zero tolerance for child sexual abuse and
          exploitation. Any content or behavior that sexualizes, grooms,
          endangers or exploits a child is forbidden, including text, images,
          drawings and anything made with AI.
        </p>
        <p>
          When we learn of it, we remove it, close the account, and report it
          to the National Center for Missing &amp; Exploited Children or the
          relevant authority where the law calls for it. Report it in the app
          with Report, then &ldquo;A child is at risk&rdquo;, or write to {MAIL}{" "}
          with &ldquo;Child safety&rdquo; in the subject. If a child is in
          danger right now, call the police first.
        </p>
      </Section>

      <Section title="Reporting and blocking">
        <p>
          In the app, every person, project, event, offer, update and message
          can be reported, and every person can be blocked. Someone you block
          cannot message you or ask to join your projects, you stop seeing what
          they post, and they are not told. On the website, use the flag on a
          project or write to {MAIL}.
        </p>
        <p>
          A person reads every report. We may remove content, or suspend or
          close an account, when these rules are broken.
        </p>
      </Section>

      <Section title="Meeting in person">
        <p>
          Projects are run by the neighbors who start them, not by
          Peoplearound. We do not check people&rsquo;s backgrounds or supervise
          events. Use the judgment you would use with anyone new: meet in
          public places, tell someone where you are going, and leave if
          something feels wrong.
        </p>
      </Section>

      <Section title="Suggestions written by AI">
        <p>
          Some drafts, answers and plans are written by AI and can be wrong.
          Check dates, places and facts before you share them. What you publish
          is yours, however it was drafted.
        </p>
      </Section>

      <Section title="The service itself">
        <p>
          Peoplearound is free and provided as it is. We work to keep it
          running and safe, but cannot promise that it will always be
          available or free of mistakes. As far as the law allows, we are not
          liable for what happens between neighbors or at their events. Nothing
          here takes away rights the law gives you.
        </p>
      </Section>

      <Section title="Leaving">
        <p>
          You can <Link href="/delete-account" className="underline underline-offset-2">delete your account</Link>{" "}
          whenever you like. What we store, and what we never store, is on the{" "}
          <Link href="/privacy" className="underline underline-offset-2">privacy page</Link>.
        </p>
        <p>
          If these terms change in a way that matters, we will say so before
          the change applies. Questions: {MAIL}.
        </p>
      </Section>

      <p className="mt-10 border-t border-slate-300 pt-4 text-xs text-black/40 dark:border-slate-600 dark:text-white/40">
        Version {VERSION}
      </p>
    </main>
  );
}
