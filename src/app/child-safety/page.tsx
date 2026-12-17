import type { Metadata } from "next";
import { ContactLink, LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Child safety standards",
  alternates: { canonical: "/child-safety" },
  description:
    "Peoplearound's standards against child sexual abuse and exploitation, and how to report a concern.",
};

/**
 * Child safety standards. Google Play requires apps where people meet and
 * talk to publish these at a public address and name a contact for them;
 * this page is that address. Public (src/lib/supabase/proxy.ts).
 */
export default function ChildSafetyPage() {
  return (
    <LegalPage
      title="Child safety standards"
      updated="December 17, 2026"
      lead={
        <>
          Peoplearound has zero tolerance for child sexual abuse and
          exploitation (CSAE) and for child sexual abuse material (CSAM). This
          page says what we forbid, what we do about it, and how to tell us.
        </>
      }
    >
      <LegalSection title="What is forbidden">
        <ul className="ml-5 list-disc space-y-1">
          <li>Any sexual content involving a minor, real or drawn, including &ldquo;jokes&rdquo;.</li>
          <li>Grooming: building a relationship with a child to abuse or exploit them.</li>
          <li>Asking a minor for images, a private meeting, or to move the conversation somewhere hidden.</li>
          <li>Sextortion, or trafficking of any kind.</li>
          <li>Sharing a child&rsquo;s photo, school, address or routine in a way that puts them at risk.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How to report">
        <p>
          In the app or on the website, open the person, post or message and
          choose <strong>Report</strong> → <strong>A child&rsquo;s safety</strong>.
          Those reports are marked urgent and read before anything else. You
          can also email <ContactLink /> with &ldquo;Child safety&rdquo; in the
          subject.
        </p>
        <p>
          If a child is in immediate danger, call your local emergency number
          (911 in the US) first. You can also report directly to the NCMEC
          CyberTipline at report.cybertip.org or 1-800-843-5678.
        </p>
      </LegalSection>

      <LegalSection title="What we do">
        <ul className="ml-5 list-disc space-y-1">
          <li>Remove the content and the account, and keep them from coming back.</li>
          <li>Report apparent CSAM to the National Center for Missing &amp; Exploited Children (NCMEC), as US law requires, and cooperate with law enforcement.</li>
          <li>Preserve what law enforcement needs, and nothing more.</li>
          <li>Never tell the reported person who reported them.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How the product is built for it">
        <ul className="ml-5 list-disc space-y-1">
          <li>Accounts are for people 13 and older; under 18, with a parent or guardian who knows.</li>
          <li>Nobody&rsquo;s location is ever shown: people are never pinned on a map.</li>
          <li>Public pages show counts, never names, of who is going or helping.</li>
          <li>Anyone can block anyone, and a block closes every conversation between them, enforced by the database.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Contact for child safety">
        <p>
          The person responsible for child safety at Peoplearound reads <ContactLink />.
          We comply with the child safety laws that apply to us.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
