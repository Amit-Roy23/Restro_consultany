import type { Metadata } from "next";

import {
  InteriorsAbout,
  InteriorsCta,
  InteriorsFoundation,
  InteriorsHero,
  InteriorsProcess,
  InteriorsServices,
  InteriorsWhy,
} from "@/components/sections/interiors/InteriorsExterior";
import { en } from "@/i18n/messages/en";

export const metadata: Metadata = {
  title: `${en.biz.interiors.brand} ${en.biz.interiors.name}`,
  description: `${en.biz.interiors.tagline}. ${en.biz.interiors.disciplines.join(" • ")}.`,
};

export default function InteriorsPage() {
  return (
    <>
      <InteriorsHero />
      <InteriorsAbout />
      <InteriorsFoundation />
      <InteriorsServices />
      <InteriorsProcess />
      <InteriorsWhy />
      <InteriorsCta />
    </>
  );
}
