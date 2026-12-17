import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT_EMAIL, ContactLink, LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account",
  alternates: { canonical: "/delete-account" },
  description: "How to delete your Peoplearound account and what is deleted with it.",
};

/**
 * Account deletion instructions. Google Play asks every app with accounts for
 * a public web address that explains how to delete one, reachable by someone
 * who no longer has the app installed. Public (src/lib/supabase/proxy.ts).
 */
export default function DeleteAccountPage() {
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Delete my Peoplearound account")}&body=${encodeURIComponent("Please delete the Peoplearound account that uses this email address.")}`;
  return (
    <LegalPage
      title="Delete your Peoplearound account"
      updated="December 17, 2026"
      lead={<>You can delete your account at any time, from the app, the website, or by email. It takes effect right away.</>}
    >
      <LegalSection title="In the Android or iPhone app">
        <p>
          <strong>Me</strong> → <strong>Settings</strong> → <strong>Delete my account</strong>,
          then confirm.
        </p>
      </LegalSection>

      <LegalSection title="On the website">
        <p>
          Sign in, open <Link href="/profile" className="underline underline-offset-2">your profile</Link>,
          and choose <strong>Delete my account</strong> at the bottom.
        </p>
      </LegalSection>

      <LegalSection title="By email">
        <p>
          No longer have the app, or can&rsquo;t sign in?{" "}
          <a href={mail} className="underline underline-offset-2">Email us</a> at <ContactLink />{" "}
          from the address on the account. We delete it within 7 days and reply
          when it&rsquo;s done.
        </p>
      </LegalSection>

      <LegalSection title="What is deleted">
        <p>
          Everything that belongs to the account, immediately and permanently:
          your profile and photo, your projects and ideas, events you organize,
          your messages, offers, stars, memberships, sign-ups and help on record.
          It can&rsquo;t be undone.
        </p>
        <p>
          <strong>What stays:</strong> a report you filed about someone else stays
          in the safety queue with your name removed, so a problem you flagged
          isn&rsquo;t forgotten.
        </p>
        <p>
          Want a copy first? Signed in on the website, your profile has{" "}
          <strong>Download my data</strong>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
