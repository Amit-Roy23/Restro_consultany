"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { useIntro } from "@/components/layout/IntroProvider";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig } from "@/config/site";
import { useContent } from "@/i18n/LanguageProvider";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Always-there WhatsApp chat button (bottom right). A small "Chat with us"
 * bubble pops out once a few seconds after the intro, and on hover.
 */
export function FloatingWhatsApp() {
  const { biz } = useContent();
  const { done } = useIntro();
  const [hint, setHint] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!done) return;
    const show = window.setTimeout(() => setHint(true), 4000);
    const hide = window.setTimeout(() => setHint(false), 10000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [done]);

  if (!siteConfig.contact.whatsapp || !done) return null;
  const open = hint || hover;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.6 }}
      className="fixed right-5 bottom-5 z-40 flex items-center gap-3 md:right-8 md:bottom-8"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none relative hidden rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0b3d22] shadow-xl sm:block"
          >
            {biz.ui.whatsappTitle}
            <span
              aria-hidden="true"
              className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 bg-white"
            />
          </motion.span>
        )}
      </AnimatePresence>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={biz.ui.whatsappTitle}
        className="group relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.7)] transition-transform hover:scale-110"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 [animation-duration:2.6s] motion-safe:animate-ping"
        />
        <SocialIcon platform="whatsapp" className="relative size-7" />
      </a>
    </motion.div>
  );
}
