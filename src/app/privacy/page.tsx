import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/LegalPage";
import { privacyPolicy } from "@/content/legal";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.summary,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} other={{ label: "Terms of Use", href: "/terms" }} />;
}
