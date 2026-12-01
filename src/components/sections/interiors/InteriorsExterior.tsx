"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Gem,
  Globe,
  HeartHandshake,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { siteConfig } from "@/config/site";
import { interiorsContent as media } from "@/content/interiors";
import { useContent } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const VALUE_ICONS = [Gem, ShieldCheck, Lightbulb, HeartHandshake];

const tel = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
const wa = (phone: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello RESTRO, I'd like to discuss a restaurant interiors / construction project.",
  )}`;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function InteriorsHero() {
  const { biz } = useContent();
  const t = biz.interiors;
  const phone = media.phones[0]!;

  return (
    <section className="grain relative overflow-hidden bg-[radial-gradient(ellipse_60%_60%_at_85%_10%,rgba(217,120,42,0.22),transparent_70%)]">
      <Container className="relative grid items-center gap-14 pt-[calc(var(--nav-height)+4rem)] pb-20 lg:grid-cols-12 lg:pb-28">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-3">
              <Image
                src="/brand/resto-mark-light.png"
                alt=""
                width={531}
                height={598}
                className="h-12 w-auto"
              />
              <span className="font-display text-3xl font-bold tracking-[0.08em]">
                {t.brand}
              </span>
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.1}
            text={t.name}
            className="mt-6 text-5xl md:text-7xl xl:text-8xl"
          />
          <Reveal delay={0.35}>
            <p className="mt-5 font-display text-2xl text-accent italic md:text-3xl">
              {t.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <ul className="mt-7 flex flex-wrap gap-2">
              {t.disciplines.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-foreground/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.55}>
            <p className="mt-7 max-w-lg text-lg text-muted">{t.promise}</p>
          </Reveal>
          <Reveal delay={0.65} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <a
                href={wa(phone)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 font-semibold text-accent-foreground shadow-[0_18px_40px_-14px_rgba(217,120,42,0.7)] transition-colors hover:bg-foreground sm:w-auto"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {t.cta.whatsapp}
              </a>
            </Magnetic>
            <a
              href="#interiors-services"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-foreground/20 px-8 font-semibold transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              {biz.interiors.servicesLabel}
              <ArrowRight className="size-4 rotate-90" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Framed photos, like the brochure cover */}
        <div className="relative lg:col-span-6">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -top-4 -right-4 bottom-4 left-4 rounded-2xl border-2 border-accent/70"
            />
            <ImageReveal className="relative aspect-[1296/680] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <Image
                src={media.images.hero.src}
                alt="An elegant fine-dining room with chandeliers and plants"
                fill
                preload
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 1.1, delay: 0.8, ease: EASE }}
            className="absolute -bottom-10 -left-4 hidden w-[42%] overflow-hidden rounded-xl border-4 border-background shadow-2xl sm:block"
          >
            <div className="relative aspect-square">
              <Image
                src={media.images.lounge.src}
                alt="A luxury lounge with warm lighting"
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who we are                                                          */
/* ------------------------------------------------------------------ */

export function InteriorsAbout() {
  const { biz } = useContent();
  const t = biz.interiors.who;

  return (
    <section className="bg-foreground py-24 text-background md:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-5">
          <Image
            src={media.images.lounge.src}
            alt="A luxury lounge with warm lighting"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel number={1} tone="light">
            {t.label}
          </SectionLabel>
          <TextReveal text={t.title} className="mt-6 text-4xl md:text-6xl" />
          {t.body.map((paragraph, index) => (
            <Reveal key={paragraph} inView delay={0.1 + index * 0.1}>
              <p
                className={cn(
                  "mt-6",
                  index === 0 ? "text-lg text-background md:text-xl" : "text-ink-muted",
                )}
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.highlights.map((item, index) => (
              <Reveal key={item.title} inView delay={0.2 + index * 0.1}>
                <div className="h-full rounded-2xl border border-background/10 bg-paper p-6">
                  <p className="font-display text-xl font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm text-ink-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vision, mission & values                                            */
/* ------------------------------------------------------------------ */

export function InteriorsFoundation() {
  const { biz } = useContent();
  const t = biz.interiors.foundation;

  return (
    <section className="grain relative bg-background py-24 md:py-32">
      <Container>
        <SectionLabel number={2}>{t.label}</SectionLabel>
        <TextReveal text={t.title} className="mt-6 text-4xl md:text-6xl" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[
            [t.visionLabel, t.vision],
            [t.missionLabel, t.mission],
          ].map(([label, text], index) => (
            <Reveal key={label} inView delay={index * 0.12}>
              <figure className="relative h-full overflow-hidden rounded-3xl border border-border bg-surface/70 p-8 md:p-10">
                <span
                  aria-hidden="true"
                  className="absolute -top-6 -right-2 font-display text-[9rem] leading-none text-accent/10"
                >
                  “
                </span>
                <figcaption className="eyebrow text-accent">{label}</figcaption>
                <blockquote className="mt-4 font-display text-2xl leading-snug md:text-3xl">
                  {text}
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.values.map((value, index) => {
            const Icon = VALUE_ICONS[index] ?? Gem;
            return (
              <motion.li
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                className="group rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-accent/60"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent/15 text-accent transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-xl font-semibold">{value.title}</p>
                <p className="mt-2 text-sm text-foreground/70">{value.body}</p>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function InteriorsServices() {
  const { biz } = useContent();
  const t = biz.interiors;

  return (
    <section
      id="interiors-services"
      aria-label={t.servicesLabel}
      className="scroll-mt-4 bg-paper py-24 text-background md:py-32"
    >
      <Container className="flex flex-col gap-24 md:gap-32">
        {t.services.map((service, index) => {
          const image = media.images.services[index]!;
          const flip = index % 2 === 1;
          return (
            <article
              key={service.title}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={cn(
                  "relative lg:col-span-6",
                  flip && "lg:order-2 lg:col-start-7",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-4 h-[70%] w-[70%] rounded-2xl bg-accent/15",
                    flip ? "-left-4" : "-right-4",
                  )}
                />
                <div
                  className="relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(20,16,13,0.5)]"
                  style={{ aspectRatio: `${image.width} / ${image.height}` }}
                >
                  <ImageReveal className="absolute inset-0">
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </ImageReveal>
                </div>
                <span className="absolute -top-5 left-5 font-display text-6xl font-bold text-accent drop-shadow-md md:text-7xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={cn("lg:col-span-6", flip && "lg:order-1")}>
                <p className="eyebrow text-accent-deep">{service.label}</p>
                <TextReveal text={service.title} className="mt-4 text-3xl md:text-5xl" />
                <Reveal inView delay={0.1}>
                  <p className="mt-5 text-lg text-ink-muted">{service.intro}</p>
                </Reveal>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {service.points.map((point, pointIndex) => (
                    <motion.li
                      key={point.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.6, delay: pointIndex * 0.07, ease: EASE }}
                      className="flex gap-3 rounded-xl border border-background/10 bg-foreground/60 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block font-semibold">{point.title}</span>
                        <span className="mt-1 block text-sm text-ink-muted">
                          {point.body}
                        </span>
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export function InteriorsProcess() {
  const { biz } = useContent();
  const t = biz.interiors.process;

  return (
    <section className="grain relative bg-background py-24 md:py-32">
      <Container>
        <SectionLabel number={3}>{t.label}</SectionLabel>
        <TextReveal text={t.title} className="mt-6 text-4xl md:text-6xl" />

        <ol className="relative mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {t.steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: EASE }}
              className="relative flex gap-5"
            >
              <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-accent font-display text-xl font-semibold text-accent-foreground shadow-[0_10px_30px_-10px_rgba(217,120,42,0.8)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="pt-1">
                <span className="block font-display text-2xl font-semibold">
                  {step.title}
                </span>
                <span className="mt-2 block text-foreground/70">{step.body}</span>
              </span>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose RESTRO                                                   */
/* ------------------------------------------------------------------ */

export function InteriorsWhy() {
  const { biz } = useContent();
  const t = biz.interiors.why;

  return (
    <section className="bg-foreground py-24 text-background md:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel number={4} tone="light">
            {t.label}
          </SectionLabel>
          <TextReveal text={t.title} className="mt-6 text-4xl md:text-6xl" />
          <Reveal inView delay={0.1}>
            <p className="mt-6 text-lg text-ink-muted">{t.intro}</p>
          </Reveal>
          <ul className="mt-10 flex flex-col gap-5">
            {t.points.map((point, index) => (
              <motion.li
                key={point.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                className="flex gap-4 border-b border-background/10 pb-5"
              >
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold">
                    {point.title}
                  </span>
                  <span className="mt-1 block text-ink-muted">{point.body}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
        <ImageReveal className="relative aspect-[586/354] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(20,16,13,0.5)] lg:col-span-6">
          <Image
            src={media.images.brand.src}
            alt="The RESTRO key-and-cloche mark beside a professional kitchen"
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact band                                                        */
/* ------------------------------------------------------------------ */

export function InteriorsCta() {
  const { biz } = useContent();
  const t = biz.interiors.cta;

  return (
    <section className="relative overflow-hidden bg-[#2a1a10] py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_100%_100%,rgba(217,120,42,0.35),transparent_70%)]"
      />
      <Container className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-5xl font-semibold md:text-7xl">
            <span className="block">{t.title[0]}</span>
            <span className="block text-accent italic">{t.title[1]}</span>
          </h2>
          <Reveal inView delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-foreground/75">{t.body}</p>
          </Reveal>
        </div>

        <div className="rounded-3xl border border-accent/30 bg-background/60 p-7 backdrop-blur-md md:p-9 lg:col-span-6">
          <p className="eyebrow text-accent">{t.contactLabel}</p>
          <ul className="mt-5 flex flex-col gap-3">
            {media.phones.map((phone) => (
              <li key={phone} className="flex flex-wrap items-center gap-3">
                <a
                  href={tel(phone)}
                  className="inline-flex items-center gap-3 font-display text-2xl font-semibold tabular-nums hover:text-accent md:text-3xl"
                >
                  <Phone className="size-5 text-accent" aria-hidden="true" />
                  {phone}
                </a>
                <a
                  href={wa(phone)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.whatsapp} ${phone}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#25D366] px-3 text-sm font-semibold text-black"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {t.whatsapp}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-2 text-foreground/80">
            <a
              href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("RESTRO Interiors & Exterior enquiry")}`}
              className="inline-flex items-center gap-2 break-all hover:text-accent"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {siteConfig.contact.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Globe className="size-4 text-accent" aria-hidden="true" />
              {media.website}
            </span>
          </div>
          <p className="mt-8 eyebrow text-accent">{t.locationsLabel}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {media.locations.map((place) => (
              <li
                key={place}
                className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-3 py-1.5 text-sm"
              >
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                {place}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Home page teaser                                                    */
/* ------------------------------------------------------------------ */

export function InteriorsTeaser() {
  const { biz } = useContent();
  const t = biz.interiors;

  return (
    <section
      id="interiors"
      aria-labelledby="interiors-teaser-heading"
      className="relative overflow-hidden bg-[#2a1a10] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_0%_0%,rgba(217,120,42,0.3),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3">
            <Image
              src="/brand/resto-mark-light.png"
              alt=""
              width={531}
              height={598}
              className="h-10 w-auto"
            />
            <span className="font-display text-2xl font-bold tracking-[0.08em]">
              {t.brand}
            </span>
          </p>
          <TextReveal
            id="interiors-teaser-heading"
            text={t.name}
            className="mt-5 text-5xl md:text-7xl"
          />
          <Reveal inView delay={0.1}>
            <p className="mt-4 font-display text-2xl text-accent italic">{t.tagline}</p>
          </Reveal>
          <Reveal inView delay={0.2}>
            <p className="mt-5 text-lg text-foreground/75">{t.promise}</p>
          </Reveal>
          <ul className="mt-7 grid grid-cols-2 gap-2">
            {t.disciplines.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.08, ease: EASE }}
                className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm font-medium"
              >
                {item}
              </motion.li>
            ))}
          </ul>
          <Reveal inView delay={0.3} className="mt-9">
            <Link
              href="/interiors"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent px-8 font-semibold text-accent-foreground transition-colors hover:bg-foreground"
            >
              {t.explore}
              <ArrowUpRight
                className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <span
            aria-hidden="true"
            className="absolute -top-4 -right-4 bottom-4 left-4 rounded-2xl border-2 border-accent/60"
          />
          <ImageReveal className="relative aspect-[1296/680] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <Image
              src={media.images.hero.src}
              alt="An elegant fine-dining room with chandeliers and plants"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="mt-6 grid grid-cols-4 gap-3">
            {media.images.services.map((image, index) => (
              <ImageReveal
                key={image.src}
                delay={0.1 + index * 0.08}
                className="relative aspect-[4/3] overflow-hidden rounded-xl"
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="14vw"
                  className="object-cover"
                />
              </ImageReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
