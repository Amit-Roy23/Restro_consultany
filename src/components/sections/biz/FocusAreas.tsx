"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BedDouble, CookingPot, UtensilsCrossed } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { useContent } from "@/i18n/LanguageProvider";

const ICONS = [UtensilsCrossed, CookingPot, BedDouble];

/**
 * The three things people search for us by — restaurant consultants in
 * Kolkata, cloud kitchen set-up in India and hotel F&B consultancy — as real
 * headings with real descriptions (good for visitors and for search engines).
 */
export function FocusAreas() {
  const { biz } = useContent();
  const t = biz.focus;

  return (
    <section
      id="expertise"
      aria-labelledby="focus-heading"
      className="relative bg-background py-24 md:py-32"
    >
      <Container>
        <SectionLabel>{t.label}</SectionLabel>
        <TextReveal
          as="h2"
          id="focus-heading"
          text={t.title}
          className="mt-6 max-w-4xl text-4xl md:text-6xl"
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = ICONS[index] ?? UtensilsCrossed;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-surface/50 p-7 transition-colors duration-500 hover:border-accent/50 md:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-6 font-display text-[9rem] leading-none font-bold text-foreground/[0.04] transition-colors duration-500 group-hover:text-accent/10"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold md:text-3xl">{item.title}</h3>
                  <p className="mt-3 flex-1 text-foreground/70">{item.body}</p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {t.cta}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
