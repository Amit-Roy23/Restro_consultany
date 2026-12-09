"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { RotatingStamp } from "@/components/ui/RotatingStamp";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { useContent } from "@/i18n/LanguageProvider";
import { whatsappHref } from "@/lib/whatsapp";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "6 months free support" — the promise made unmissable: a big rotating seal,
 * the pitch, and a month-by-month track of what the six months cover.
 */
export function SupportPromise() {
  const { biz } = useContent();
  const t = biz.support;

  return (
    <section
      id="support"
      aria-labelledby="support-heading"
      className="grain relative overflow-hidden bg-[linear-gradient(170deg,#1c140f_0%,#2a1a10_55%,#3b2112_100%)] py-24 md:py-32"
    >
      {/* warm glow behind the seal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(207,162,94,0.22),transparent_65%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* The seal */}
          <motion.div
            className="mx-auto lg:col-span-5"
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <RotatingStamp
              // Decorative brand stamp (hidden from screen readers), kept in
              // Latin capitals so it sits evenly round the ring in every language.
              text="Free support · 6 months · Free support · 6 months · "
              fit
              className="size-[17rem] text-gold md:size-[22rem]"
            >
              <div className="grid size-[11.5rem] place-items-center rounded-full bg-gradient-to-br from-gold via-accent to-[#9a4a18] text-center text-black shadow-[0_30px_80px_-20px_rgba(217,120,42,0.8)] md:size-[15rem]">
                <div>
                  <p className="font-display text-[5.5rem] leading-none font-bold tracking-tighter md:text-[7.5rem]">
                    {t.sealNumber}
                  </p>
                  <p className="mt-1 text-sm font-semibold tracking-[0.2em] uppercase md:text-base">
                    {t.sealUnit}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-black/85 px-3 py-1 text-xs font-semibold text-gold md:text-sm">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    {t.sealText}
                  </p>
                </div>
              </div>
            </RotatingStamp>
          </motion.div>

          {/* The pitch */}
          <div className="lg:col-span-7">
            <SectionLabel className="text-gold">{t.label}</SectionLabel>
            <TextReveal
              id="support-heading"
              text={t.title}
              className="mt-6 text-4xl md:text-6xl"
            />
            <Reveal inView delay={0.15}>
              <p className="mt-6 max-w-2xl text-lg text-foreground/80">{t.body}</p>
            </Reveal>
            <Reveal inView delay={0.25} className="mt-8">
              <Magnetic>
                <a
                  href={whatsappHref(
                    "Hello Resto Consultancy! I'd like to know more about your 6 months free handholding support.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-gold px-8 font-semibold text-black transition-colors hover:bg-foreground"
                >
                  {t.cta}
                  <ArrowRight
                    className="size-5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </div>

        {/* Month-by-month track */}
        <ol className="relative mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
          {/* the line the months sit on (desktop) */}
          <motion.span
            aria-hidden="true"
            className="absolute top-5 right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-gold via-accent to-gold lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          {t.months.map((month, index) => (
            <motion.li
              key={month.title}
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.12, ease: EASE }}
            >
              <span className="relative z-10 grid size-10 place-items-center rounded-full border border-gold/60 bg-[#1c140f] font-display text-sm font-semibold text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mt-4 h-full rounded-2xl border border-foreground/10 bg-black/30 p-5">
                <p className="text-xs tracking-[0.18em] text-gold/80 uppercase">
                  {t.monthLabel} {index + 1}
                </p>
                <p className="mt-2 font-display text-lg font-semibold">{month.title}</p>
                <p className="mt-1.5 text-sm text-foreground/70">{month.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
