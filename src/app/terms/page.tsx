import Link from "next/link";
import type { Metadata } from "next";
import { ContactLink, LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
  description: "The rules of Peoplearound, on the website and in the apps, in plain words.",
};

/**
 * Terms of use. Public (src/lib/supabase/proxy.ts), because the app stores
 * link to it and people read it before they sign up. Short and plain, like
 * /privacy; the community rules here are the ones the report queue
 * (/admin/reports) is worked against.
 */
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="December 17, 2026"
      lead={
        <>
          Peoplearound helps neighbors start and finish things together. These
          are the rules for using it, on the website and in the Android and
          iPhone apps. By making an account you agree to them.
        </>
      }
    >
      <LegalSection title="Who can use it">
        <p>
          You must be at least 13 years old. If you are under 18, use it with a
          parent or guardian who knows you are here. One account per person,
          in your own name or a name people around you know you by.
        </p>
      </LegalSection>

      <LegalSection id="community-rules" title="Community rules">
        <p>Everything you post is seen by your neighbors. So:</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>No harassment, threats, bullying or hate toward anyone, for any reason.</li>
          <li>No sexual content, and never anything sexual involving a minor (see <Link href="/child-safety" className="underline underline-offset-2">Child safety</Link>).</li>
          <li>No violence, and nothing that encourages self-harm.</li>
          <li>No scams, spam, or selling things nobody asked about.</li>
          <li>Don&rsquo;t pretend to be someone else, or an organization you don&rsquo;t speak for.</li>
          <li>Don&rsquo;t post anyone&rsquo;s private details (home address, phone, photos) without their permission.</li>
          <li>Nothing illegal where you or they live.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Reporting and blocking">
        <p>
          In the app, every person, project, event, offer and message has a{" "}
          <strong>Report</strong> option; on the website, projects have{" "}
          <strong>Flag</strong>, and anything else can be emailed to us. Reports go to a human who reads every
          one, usually within a day; reports about a child&rsquo;s safety are
          read first. You can also <strong>block</strong> anyone: they can no
          longer message you, you stop seeing what they post, and they are not
          told.
        </p>
        <p>
          We may remove anything that breaks these rules and suspend or delete
          accounts that do it, without notice when someone&rsquo;s safety is at
          stake.
        </p>
      </LegalSection>

      <LegalSection title="What you post">
        <p>
          It stays yours. You give Peoplearound permission to show it to the
          people it&rsquo;s meant for, and on public pages you choose to publish
          (an event&rsquo;s or project&rsquo;s share page). You can delete it,
          or your whole account, at any time.
        </p>
      </LegalSection>

      <LegalSection title="Meeting in person">
        <p>
          Peoplearound is about doing real things with real people. Meet in
          public places, bring a friend when you can, and never share more than
          you&rsquo;re comfortable with. We don&rsquo;t check who people are, and
          we aren&rsquo;t responsible for what happens at events organized here.
        </p>
      </LegalSection>

      <LegalSection title="Money">
        <p>
          Peoplearound is free. If an organizer links to a payment page (a
          fundraiser, a Venmo), that payment is between you and them; we
          never handle it.
        </p>
      </LegalSection>

      <LegalSection title="The service itself">
        <p>
          We work hard to keep it running and your data safe, but it&rsquo;s
          provided as it is, without guarantees. We may change these terms;
          when the change matters, we&rsquo;ll say so in the app first.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions, or something here that doesn&rsquo;t match what you see: <ContactLink />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
