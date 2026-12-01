"use client";

import { ArrowUpRight } from "lucide-react";

import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig } from "@/config/site";
import { useContent } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/lib/whatsapp";

/** A green "Chat with us on WhatsApp" card: one tap opens the chat. */
export function WhatsAppCard({ className }: { className?: string }) {
  const { biz } = useContent();
  const { ui } = biz;
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-[#0f2a1c] p-6 text-white ring-1 ring-[#25D366]/30 transition-transform duration-500 hover:-translate-y-1",
        className,
      )}
    >
      {/* chat-bubble pattern */}
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-10 size-44 rounded-full bg-[radial-gradient(closest-side,rgba(37,211,102,0.35),transparent)] transition-transform duration-700 group-hover:scale-125"
      />
      <span className="relative flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-[#25D366] text-[#0b3d22] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)]">
          <SocialIcon platform="whatsapp" className="size-7" />
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-[#25D366]" />
          </span>
          {ui.online}
        </span>
      </span>
      <span className="relative">
        <span className="block font-display text-2xl leading-snug font-semibold">
          {ui.whatsappTitle}
        </span>
        <span className="mt-2 block text-sm text-white/70">{ui.whatsappNote}</span>
      </span>
      <span className="relative flex items-center justify-between gap-3 rounded-full bg-[#25D366] py-3 pr-3 pl-5 font-semibold text-[#0b3d22]">
        <span className="tabular-nums">{number}</span>
        <span className="inline-flex items-center gap-1.5 text-sm">
          {ui.chatNow}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
    </a>
  );
}
