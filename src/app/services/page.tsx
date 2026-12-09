import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/PageHeader";
import { FocusAreas } from "@/components/sections/biz/FocusAreas";
import { SupportPromise } from "@/components/sections/biz/SupportPromise";
import { LicensingSection } from "@/components/sections/biz/LicensingSection";
import { ManagementSection } from "@/components/sections/biz/ManagementSection";
import { ManpowerSection } from "@/components/sections/biz/ManpowerSection";
import { MottoBand } from "@/components/sections/biz/MottoBand";
import { Services } from "@/components/sections/home/Services";
import { en } from "@/i18n/messages/en";

export const metadata: Metadata = {
  title: "Restaurant, Cloud Kitchen & Hotel F&B Consultancy Services",
  description: `${en.pages.services.intro} Restaurant consultants in Kolkata, cloud kitchen setup across India and hotel F&B consultancy — with 6 months of free support after launch.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader page="services" />
      <Services showCta={false} showHeading={false} turnkey />
      <FocusAreas />
      <ManagementSection />
      <LicensingSection />
      <ManpowerSection />
      <SupportPromise />
      <MottoBand />
    </>
  );
}
