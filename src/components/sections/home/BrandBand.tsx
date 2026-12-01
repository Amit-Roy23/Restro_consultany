"use client";

import { KineticBand } from "@/components/ui/KineticBand";
import { useContent } from "@/i18n/LanguageProvider";

const clean = (text: string) => text.replace(/[.।]\s*$/u, "");

/** Kinetic text band built from the brand's own (translated) lines. */
export function BrandBand({ variant }: { variant: "made-easy" | "borders" }) {
  const { biz } = useContent();
  const phrases =
    variant === "made-easy"
      ? [biz.motto.slogan, ...biz.opportunities.tagline]
      : [biz.hospiverse.tagline, ...biz.management.tagline];
  return <KineticBand phrases={phrases.map(clean)} />;
}
