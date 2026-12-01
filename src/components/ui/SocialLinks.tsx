"use client";

import { ArrowUpRight } from "lucide-react";

import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/lib/whatsapp";
import type { SocialLink, SocialPlatform } from "@/types";

/** Each network's own colour, shown on hover (icons) or on the tile (cards). */
const BRAND: Record<SocialPlatform, string> = {
  instagram:
    "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
  facebook: "bg-[#1877F2]",
  whatsapp: "bg-[#25D366]",
  youtube: "bg-[#FF0000]",
  linkedin: "bg-[#0A66C2]",
};

/** WhatsApp links open a chat with a friendly opening message. */
const hrefFor = (social: SocialLink) =>
  social.platform === "whatsapp" ? whatsappHref() : social.href;

/**
 * The official social profiles.
 * - `icons`: compact round buttons that fill with the network's colour on hover.
 * - `cards`: larger rows with the colour tile, name and handle.
 */
export function SocialLinks({
  variant = "icons",
  className,
}: {
  variant?: "icons" | "cards";
  className?: string;
}) {
  const socials = siteConfig.socials;
  if (socials.length === 0) return null;

  if (variant === "cards") {
    return (
      <ul className={cn("flex flex-col gap-3", className)}>
        {socials.map((social) => (
          <li key={social.platform}>
            <a
              href={hrefFor(social)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-foreground/10 bg-surface/60 p-3 pr-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground/25"
            >
              <span
                className={cn(
                  "grid size-12 shrink-0 place-items-center rounded-xl text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6",
                  BRAND[social.platform],
                )}
              >
                <SocialIcon platform={social.platform} className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-foreground">
                  {social.label}
                </span>
                {social.handle && (
                  <span className="block truncate text-sm text-muted">
                    {social.handle}
                  </span>
                )}
              </span>
              <ArrowUpRight
                className="size-5 text-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("flex gap-2.5", className)}>
      {socials.map((social) => (
        <li key={social.platform}>
          <a
            href={hrefFor(social)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className="group relative grid size-11 place-items-center overflow-hidden rounded-full border border-foreground/20 text-foreground transition-[border-color,color,transform] duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-0 scale-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-100",
                BRAND[social.platform],
              )}
            />
            <SocialIcon platform={social.platform} className="relative size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
