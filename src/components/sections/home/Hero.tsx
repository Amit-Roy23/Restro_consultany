"use client";

import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Languages, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import {
  type LeadMode,
  LeadDialog,
  openLeadDialog,
} from "@/components/sections/home/LeadDialog";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { VideoSlot } from "@/components/ui/VideoSlot";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIntro } from "@/components/layout/IntroProvider";
import { useContent } from "@/i18n/LanguageProvider";
import { languages } from "@/i18n/languages";

export function Hero() {
  const { hero: heroContent, biz } = useContent();
  const { lead } = biz;
  const { eyebrow, headline, description, stats, scrollLabel, showcase } = heroContent;

  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = usePrefersReducedMotion();
  const { done } = useIntro();
  const animate = isDesktop && !reduceMotion;

  // "Start your project" / "Free consultation" dialog.
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [leadMode, setLeadMode] = useState<LeadMode>("consult");
  const openLead = (next: LeadMode) => {
    flushSync(() => setLeadMode(next));
    openLeadDialog(dialogRef.current);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // A light spring so the backdrop and showcase glide rather than track the
  // scroll position frame-for-frame.
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.4,
    restDelta: 0.0005,
  });

  const textOpacity = useTransform(progress, [0.08, 0.38], [1, 0]);
  const textY = useTransform(progress, [0, 0.4], [0, -140]);
  const textScale = useTransform(progress, [0, 0.4], [1, 0.94]);

  const frameOpacity = useTransform(progress, [0.04, 0.14], [0, 1]);
  const frameY = useTransform(progress, [0.04, 0.72], ["64vh", "0vh"]);
  const frameScale = useTransform(progress, [0.12, 0.72], [0.3, 1]);
  const frameRadius = useTransform(progress, [0.12, 0.72], [36, 0]);
  const captionOpacity = useTransform(progress, [0.72, 0.85], [0, 1]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative"
      style={animate ? { height: "260vh" } : undefined}
    >
      <div
        className={cn(
          "grain flex flex-col overflow-hidden",
          animate ? "sticky top-0 h-svh" : "relative min-h-[100svh]",
          "bg-background",
        )}
      >
        <Backdrop progress={progress} animate={animate} />

        <motion.div
          style={
            animate ? { opacity: textOpacity, y: textY, scale: textScale } : undefined
          }
          className="flex flex-1 flex-col"
        >
          <Container className="relative flex flex-1 flex-col items-center justify-center pt-[calc(var(--nav-height)+2rem)] pb-10 text-center md:pt-[calc(var(--nav-height)+2.5rem)] lg:pb-8">
            <Reveal delay={0.05}>
              <p className="flex items-center justify-center gap-3 eyebrow text-[0.65rem] text-foreground/70 md:text-xs">
                <span
                  aria-hidden="true"
                  className="hidden h-px w-12 bg-gradient-to-r from-transparent to-accent/70 sm:block"
                />
                <span
                  aria-hidden="true"
                  className="hidden size-1.5 shrink-0 rotate-45 bg-accent sm:block"
                />
                {eyebrow}
                <span
                  aria-hidden="true"
                  className="hidden size-1.5 shrink-0 rotate-45 bg-accent sm:block"
                />
                <span
                  aria-hidden="true"
                  className="hidden h-px w-12 bg-gradient-to-l from-transparent to-accent/70 sm:block"
                />
              </p>
            </Reveal>

            <motion.h1
              id="hero-heading"
              aria-label={headline
                .map((line) => line.map((part) => part.text).join(""))
                .join(" ")}
              className="mt-5 max-w-[14ch] text-hero font-semibold sm:max-w-none"
              initial={reduceMotion ? false : "hidden"}
              animate={done ? "visible" : "hidden"}
              variants={{
                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
              }}
            >
              {headline.map((line, lineIndex) => (
                <span
                  key={lineIndex}
                  aria-hidden="true"
                  className="reveal-mask -mb-[0.1em] block overflow-hidden pb-[0.1em]"
                >
                  <motion.span
                    className="block origin-bottom-left"
                    variants={{
                      hidden: { y: "110%", rotate: 3 },
                      visible: {
                        y: "0%",
                        rotate: 0,
                        transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                  >
                    {line.map((segment, segmentIndex) =>
                      segment.accent ? (
                        <em
                          key={segmentIndex}
                          className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text pr-[0.06em] text-transparent italic"
                        >
                          {segment.text}
                        </em>
                      ) : (
                        <span key={segmentIndex}>{segment.text}</span>
                      ),
                    )}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <Reveal delay={0.55} className="mt-6 max-w-2xl">
              <p className="text-base text-pretty text-muted md:text-lg">{description}</p>
            </Reveal>

            <Reveal
              delay={0.7}
              className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            >
              <Magnetic className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openLead("project")}
                  className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-8 font-semibold text-accent-foreground shadow-[0_18px_40px_-14px_rgba(217,120,42,0.7)] transition-colors hover:bg-foreground sm:w-auto"
                >
                  {lead.startProject}
                  <ArrowRight
                    className="size-5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => openLead("consult")}
                className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full border border-foreground/25 bg-foreground/[0.04] px-8 font-semibold text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:w-auto"
              >
                <span className="relative flex size-2.5">
                  <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
                  <span className="relative size-2.5 rounded-full bg-accent" />
                </span>
                {lead.freeConsultation}
                <MessageCircle className="size-5" aria-hidden="true" />
              </button>
            </Reveal>

            <Reveal delay={0.8} className="mt-6 flex flex-col items-center gap-2">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-foreground/10 bg-background/50 py-2 pr-5 pl-3 text-sm text-foreground/85 backdrop-blur-md">
                <span className="grid size-7 place-items-center rounded-full bg-accent/15 text-accent">
                  <Languages className="size-4" aria-hidden="true" />
                </span>
                <span>{lead.languagesLead}</span>
                <RotatingLanguage play={done && !reduceMotion} />
              </p>
              <p className="max-w-sm text-xs text-muted">{lead.languagesNote}</p>
            </Reveal>

            <Reveal
              delay={0.85}
              className="mt-8 w-full max-w-xl [@media(min-width:1024px)_and_(max-height:820px)]:hidden"
            >
              <dl className="grid grid-cols-3 divide-x divide-foreground/10 border-y border-foreground/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse gap-1 px-2 py-4">
                    <dt className="eyebrow text-muted">{stat.label}</dt>
                    <dd className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {!animate && (
              <Showcase
                video={showcase.video}
                poster={showcase.videoPoster}
                tiles={showcase.tiles}
                className="mt-12 aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10"
              />
            )}
          </Container>

          <PlacesTicker label={scrollLabel} />
        </motion.div>

        {/* Showcase frame that rises and grows to fill the screen (desktop only) */}
        {animate && (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: frameOpacity,
              y: frameY,
              scale: frameScale,
              borderRadius: frameRadius,
            }}
            className="absolute inset-0 z-10 overflow-hidden will-change-transform"
          >
            <Showcase
              video={showcase.video}
              poster={showcase.videoPoster}
              tiles={showcase.tiles}
              className="absolute inset-0"
            />
            <motion.div
              style={{ opacity: captionOpacity }}
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent p-10"
            >
              <Container>
                <SectionLabel>{showcase.caption}</SectionLabel>
              </Container>
            </motion.div>
          </motion.div>
        )}
      </div>
      <LeadDialog dialogRef={dialogRef} mode={leadMode} />
    </section>
  );
}

/** Cycles through the languages' own names; width is reserved for the longest. */
function RotatingLanguage({ play }: { play: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!play) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % languages.length),
      2200,
    );
    return () => window.clearInterval(timer);
  }, [play]);

  const current = languages[index]!;

  return (
    <>
      <span className="sr-only">{languages.map((item) => item.native).join(", ")}</span>
      <span
        aria-hidden="true"
        className="relative inline-grid overflow-hidden text-center font-semibold text-accent"
      >
        {/* Invisible copies hold the width of the longest name. */}
        {languages.map((item) => (
          <span key={item.code} className="invisible col-start-1 row-start-1">
            {item.native}
          </span>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={current.code}
            className="col-start-1 row-start-1"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {current.native}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

/** Showreel video when available, otherwise a mosaic of project photos. */
function Showcase({
  video,
  poster,
  tiles,
  className,
}: {
  video?: string;
  poster?: string;
  tiles: ImageAsset[];
  className?: string;
}) {
  return (
    <div className={cn("relative bg-background", className)}>
      <VideoSlot
        src={video}
        poster={poster ? { src: poster, alt: "" } : tiles[0]}
        fallback={
          <div className="grid h-full grid-cols-3 grid-rows-2 gap-1">
            {tiles.slice(0, 6).map((tile) => (
              <div key={tile.src} className="relative overflow-hidden">
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="34vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        }
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Backdrop: typography-first, no photos                               */
/* ------------------------------------------------------------------ */

/**
 * Warm light, a fine architectural grid that fades out from the centre,
 * a cursor-following spotlight (desktop) and quiet edge labels. Moves a
 * little with the scroll so it settles back as the showreel rises.
 */
function Backdrop({
  progress,
  animate,
}: {
  progress: MotionValue<number>;
  animate: boolean;
}) {
  const gridY = useTransform(progress, [0, 0.6], [0, -120]);
  const gridScale = useTransform(progress, [0, 0.6], [1, 1.12]);
  const fade = useTransform(progress, [0.05, 0.45], [1, 0]);

  // Cursor spotlight, as a percentage of the hero box.
  const mx = useMotionValue(50);
  const my = useMotionValue(42);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(217,120,42,0.13), transparent 60%)`;

  useEffect(() => {
    if (!animate) return;
    const onMove = (event: PointerEvent) => {
      mx.set((event.clientX / window.innerWidth) * 100);
      my.set((event.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animate, mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Warm light */}
      <div className="absolute -top-[30%] left-1/2 h-[90%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,120,42,0.20),transparent)] motion-safe:animate-breathe" />
      <div className="absolute -bottom-[30%] -left-[15%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(150,70,35,0.28),transparent)] [--gx:6%] [--gy:-5%] motion-safe:animate-glow" />
      <div className="absolute -right-[15%] -bottom-[25%] h-[65%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(207,162,94,0.14),transparent)] [--gx:-6%] [--gy:-4%] motion-safe:animate-glow motion-safe:[animation-delay:-9s]" />

      {/* Architectural grid */}
      <motion.div
        style={animate ? { y: gridY, scale: gridScale, opacity: fade } : undefined}
        className="absolute -inset-x-10 -inset-y-20 bg-[linear-gradient(to_right,rgba(243,237,228,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,237,228,0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)] [background-size:72px_72px] md:[background-size:96px_96px]"
      />
      {/* Two "plan" circles, like a compass on a drawing */}
      <motion.svg
        style={animate ? { opacity: fade } : undefined}
        viewBox="0 0 1000 1000"
        className="absolute top-1/2 left-1/2 hidden size-[min(110vh,1100px)] -translate-x-1/2 -translate-y-1/2 md:block"
      >
        <circle
          cx="500"
          cy="500"
          r="420"
          fill="none"
          stroke="rgba(217,120,42,0.16)"
          strokeWidth="1"
        />
        <circle
          cx="500"
          cy="500"
          r="470"
          fill="none"
          stroke="rgba(243,237,228,0.08)"
          strokeWidth="1"
          strokeDasharray="2 10"
          className="origin-center motion-safe:animate-[spin_120s_linear_infinite]"
        />
      </motion.svg>

      {animate && (
        <motion.div style={{ background: spotlight }} className="absolute inset-0" />
      )}

      {/* Quiet edge labels */}
      <motion.div
        style={animate ? { opacity: fade } : undefined}
        className="absolute inset-y-0 left-6 hidden items-center xl:flex"
      >
        <span className="flex rotate-180 items-center gap-4 eyebrow text-[0.65rem] text-foreground/40 [writing-mode:vertical-rl]">
          <span className="h-16 w-px bg-foreground/20" />
          Est. 2011
        </span>
      </motion.div>
      <motion.div
        style={animate ? { opacity: fade } : undefined}
        className="absolute inset-y-0 right-6 hidden items-center xl:flex"
      >
        <span className="flex items-center gap-4 eyebrow text-[0.65rem] text-foreground/40 [writing-mode:vertical-rl]">
          Resto Consultancy
          <span className="h-16 w-px bg-foreground/20" />
        </span>
      </motion.div>

      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

/** Cities and countries we work in, gliding along the bottom edge. */
const PLACES = [
  "Kolkata",
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Guwahati",
  "Hyderabad",
  "Dhaka",
  "Dubai",
  "Maldives",
  "Bangkok",
  "Doha",
  "Riyadh",
  "Kathmandu",
  "Jakarta",
  "Copenhagen",
];

function PlacesTicker({ label }: { label: string }) {
  const row = [...PLACES, ...PLACES];
  return (
    <div className="relative flex shrink-0 items-center gap-6 border-t border-foreground/10 bg-background/40 py-3.5 backdrop-blur-sm">
      <span className="hidden shrink-0 items-center gap-2 pl-6 eyebrow text-[0.6rem] text-muted md:flex lg:pl-10">
        <span className="relative h-6 w-px overflow-hidden bg-foreground/15">
          <span className="absolute inset-0 animate-scroll-cue bg-accent motion-reduce:animate-none" />
        </span>
        {label}
      </span>
      <div
        aria-hidden="true"
        className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="flex w-max animate-marquee items-center gap-8 [animation-duration:60s] motion-reduce:animate-none">
          {row.map((place, index) => (
            <span
              key={`${place}-${index}`}
              className="flex items-center gap-8 font-display text-sm tracking-[0.18em] text-foreground/45 uppercase"
            >
              {place}
              <span className="size-1 rotate-45 bg-accent/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
