import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy"
      updated="December 2026"
      sections={[
        { h: "Who we are", p: [`${site.name} ("Pixiverse", "we") operates this website. We are based in ${site.location}. You can reach us at ${site.email}.`] },
        { h: "What we collect", p: ["When you use our contact form we collect your name, email address, company, enquiry type, optional budget and the message you write.", "We collect basic, privacy-friendly analytics about page visits. We do not use advertising cookies."] },
        { h: "How we use it", p: ["We use your details only to reply to your enquiry, prepare a proposal and manage our relationship with you. We never sell your data."] },
        { h: "Sharing", p: ["We use a small number of service providers to run this website and send email, such as our hosting and email delivery providers. They process data only on our instructions."] },
        { h: "Retention", p: ["We keep enquiry data for up to 24 months after our last contact, unless we start working together, in which case contract records are kept as required by law."] },
        { h: "Your rights", p: [`You can ask us to access, correct or delete your personal data at any time by emailing ${site.email}. We respond within 30 days.`] },
        { h: "Changes", p: ["We may update this policy. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
