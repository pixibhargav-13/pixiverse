import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      path="/terms"
      updated="December 2026"
      sections={[
        { h: "About these terms", p: [`These terms apply to your use of the ${site.name} website. Project work is covered by a separate written agreement.`] },
        { h: "Content", p: ["The content on this site is provided for general information. Case studies describe past work; some client names are withheld under confidentiality agreements.", "Product names and trademarks belong to their respective owners."] },
        { h: "Intellectual property", p: ["The design, text and code of this website belong to Pixiverse unless stated otherwise. Please do not copy them without permission."] },
        { h: "Liability", p: ["We work to keep this website accurate and available but cannot guarantee it will always be error-free or uninterrupted."] },
        { h: "Governing law", p: ["These terms are governed by the laws of India, with courts in Gujarat having jurisdiction."] },
        { h: "Contact", p: [`Questions about these terms can be sent to ${site.email}.`] },
      ]}
    />
  );
}
