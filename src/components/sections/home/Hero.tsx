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
import {
  ArrowRight,
  BadgeCheck,
  ChefHat,
  Handshake,
  Languages,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
  Sofa,
  UtensilsCrossed,
} from "lucide-react";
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
import { scrollToId } from "@/lib/smoothScroll";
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
        <Backdrop
          progress={progress}
          animate={animate}
          play={done}
          chips={biz.heroChips}
        />

        <motion.div
          style={
            animate ? { opacity: textOpacity, y: textY, scale: textScale } : undefined
          }
          className="flex flex-1 flex-col"
        >
          <Container className="hero-legible relative flex flex-1 flex-col items-center justify-center pt-[calc(var(--nav-height)+2rem)] pb-10 text-center md:pt-[calc(var(--nav-height)+2.5rem)] lg:pb-8">
            <Reveal delay={0.05}>
              <p className="inline-flex items-center justify-center gap-3 rounded-full bg-black/45 px-4 py-2 eyebrow text-[0.65rem] text-white md:px-5 md:text-xs">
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
              <p className="text-base leading-relaxed font-medium text-pretty text-white md:text-lg">
                {description}
              </p>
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
                className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full border border-foreground/25 bg-foreground/[0.04] px-8 font-semibold text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent max-md:bg-background/55 max-md:backdrop-blur-none sm:w-auto"
              >
                <span className="relative flex size-2.5">
                  <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
                  <span className="relative size-2.5 rounded-full bg-accent" />
                </span>
                {lead.freeConsultation}
                <MessageCircle className="size-5" aria-hidden="true" />
              </button>
            </Reveal>

            {/* The free-support promise, right under the calls to action */}
            <Reveal delay={0.75} className="mt-5">
              <button
                type="button"
                onClick={() => scrollToId("support")}
                className="group inline-flex items-center gap-3 rounded-full border border-gold/50 bg-black/55 py-1.5 pr-4 pl-1.5 text-left text-sm text-white shadow-[0_0_0_4px_rgba(207,162,94,0.08)] transition-colors hover:border-gold max-sm:flex-col max-sm:gap-1.5 max-sm:rounded-2xl max-sm:px-3 max-sm:py-2.5 max-sm:text-center max-sm:text-xs"
              >
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-gold to-accent px-3 py-1 font-semibold whitespace-nowrap text-black max-sm:text-sm">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  {biz.support.badge}
                </span>
                <span className="font-medium text-white/90 group-hover:text-white">
                  {biz.support.heroLine}
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 max-sm:hidden"
                  aria-hidden="true"
                />
              </button>
            </Reveal>

            <Reveal delay={0.8} className="mt-6 flex flex-col items-center gap-2">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-foreground/10 bg-background/50 py-2 pr-5 pl-3 text-sm text-foreground/85 backdrop-blur-md max-md:bg-background/70 max-md:backdrop-blur-none">
                <span className="grid size-7 place-items-center rounded-full bg-accent/15 text-accent">
                  <Languages className="size-4" aria-hidden="true" />
                </span>
                <span>{lead.languagesLead}</span>
                <RotatingLanguage play={done && !reduceMotion} />
              </p>
              <p className="max-w-md rounded-2xl bg-black/40 px-3 py-1 text-xs text-white/95">
                {lead.languagesNote}
              </p>
            </Reveal>

            <Reveal
              delay={0.85}
              className="mt-8 w-full max-w-xl [@media(min-width:1024px)_and_(max-height:820px)]:hidden"
            >
              <dl className="grid grid-cols-3 divide-x divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-black/45">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse gap-1 px-2 py-4">
                    <dt className="eyebrow text-white/85">{stat.label}</dt>
                    <dd className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                      <CountUp value={stat.value} play={done} />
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
  play,
  chips,
}: {
  progress: MotionValue<number>;
  animate: boolean;
  play: boolean;
  chips: string[];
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
      {/* Luxury hospitality film, shown in its own colours */}
      <BackgroundFilm play={play} />

      {/* Architectural grid */}
      <motion.div
        style={animate ? { y: gridY, scale: gridScale, opacity: fade } : undefined}
        className="absolute -inset-x-10 -inset-y-20 bg-[linear-gradient(to_right,rgba(243,237,228,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,237,228,0.03)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)] [background-size:72px_72px] md:[background-size:96px_96px]"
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
          stroke="rgba(243,237,228,0.05)"
          strokeWidth="1"
          strokeDasharray="2 10"
          className="origin-center motion-safe:animate-[spin_120s_linear_infinite]"
        />
      </motion.svg>

      <Cloche play={play} fade={animate ? fade : undefined} />

      {animate && (
        <motion.div style={{ background: spotlight }} className="absolute inset-0" />
      )}

      {animate && <ServiceChips labels={chips} mx={mx} my={my} fade={fade} />}

      {/* Quiet edge labels */}
      <motion.div
        style={animate ? { opacity: fade } : undefined}
        className="absolute inset-y-0 left-6 hidden items-center xl:flex"
      >
        <span className="flex rotate-180 items-center gap-4 eyebrow text-[0.65rem] text-white/75 [writing-mode:vertical-rl]">
          <span className="h-16 w-px bg-foreground/20" />
          Est. 2011
        </span>
      </motion.div>
      <motion.div
        style={animate ? { opacity: fade } : undefined}
        className="absolute inset-y-0 right-6 hidden items-center xl:flex"
      >
        <span className="flex items-center gap-4 eyebrow text-[0.65rem] text-white/75 [writing-mode:vertical-rl]">
          Resto Consultancy
          <span className="h-16 w-px bg-foreground/20" />
        </span>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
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
    <div className="relative flex shrink-0 items-center gap-6 border-t border-foreground/10 bg-black/60 py-3.5 backdrop-blur-sm max-md:bg-black/75 max-md:backdrop-blur-none">
      <span className="hidden shrink-0 items-center gap-2 pl-6 eyebrow text-[0.6rem] text-white/80 md:flex lg:pl-10">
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
              className="flex items-center gap-8 font-display text-sm tracking-[0.18em] text-white/80 uppercase"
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

/* ------------------------------------------------------------------ */
/* Signature cloche, service chips, count-up                           */
/* ------------------------------------------------------------------ */

/**
 * A large gold line-art cloche (the serving dome from the logo) that draws
 * itself behind the headline; it breathes gently and steam rises from it.
 */
function Cloche({ play, fade }: { play: boolean; fade?: MotionValue<number> }) {
  const reduceMotion = usePrefersReducedMotion();
  const draw = (delay: number, duration = 2.4) => ({
    initial: reduceMotion ? false : { pathLength: 0, opacity: 0 },
    animate: play ? { pathLength: 1, opacity: 1 } : undefined,
    transition: { duration, delay, ease: [0.65, 0, 0.35, 1] as const },
  });

  return (
    <motion.div
      style={fade ? { opacity: fade } : undefined}
      className="absolute top-[-6.5rem] left-1/2 hidden w-[min(120vw,1240px)] -translate-x-1/2 md:block"
    >
      <motion.svg
        viewBox="0 0 200 112"
        className="w-full overflow-visible"
        animate={play && !reduceMotion ? { y: [0, -3, 0] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      >
        <defs>
          <linearGradient id="hero-cloche" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9c38a" stopOpacity="0.38" />
            <stop offset="0.55" stopColor="#d9782a" stopOpacity="0.12" />
            <stop offset="1" stopColor="#d9782a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {!reduceMotion &&
          [92, 100, 108].map((x, index) => (
            <motion.path
              key={x}
              d={`M${x} 18 C${x - 5} 10 ${x + 5} 4 ${x} -6`}
              fill="none"
              stroke="#e9c38a"
              strokeWidth="0.35"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                play
                  ? { pathLength: [0, 1, 1], opacity: [0, 0.45, 0], y: [4, 0, -6] }
                  : undefined
              }
              transition={{
                duration: 3.6,
                delay: 2.6 + index * 0.7,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
            />
          ))}
        <motion.path
          d="M100 32 V25 M94 25 H106 M96 25 a4 4 0 0 1 8 0"
          fill="none"
          stroke="#e9c38a"
          strokeOpacity="0.55"
          strokeWidth="0.45"
          strokeLinecap="round"
          {...draw(1.1, 1.2)}
        />
        <motion.path
          d="M18 106 C18 60 54 32 100 32 C146 32 182 60 182 106"
          fill="none"
          stroke="url(#hero-cloche)"
          strokeWidth="0.45"
          {...draw(0.2)}
        />
        <motion.path
          d="M30 106 C30 68 60 44 100 44 C140 44 170 68 170 106"
          fill="none"
          stroke="url(#hero-cloche)"
          strokeWidth="0.25"
          strokeDasharray="0.6 1.6"
          {...draw(0.6)}
        />
      </motion.svg>
    </motion.div>
  );
}

const CHIP_ICONS = [ChefHat, UtensilsCrossed, BadgeCheck, Handshake, Sofa, LayoutGrid];
/** Positions around the headline (wide screens) and how much each follows the cursor. */
const CHIP_SPOTS = [
  { className: "left-[4%] top-[30%]", depth: 26 },
  { className: "left-[7%] top-[52%]", depth: 14 },
  { className: "left-[3%] top-[72%]", depth: 34 },
  { className: "right-[4%] top-[28%]", depth: 30 },
  { className: "right-[7%] top-[50%]", depth: 16 },
  { className: "right-[3%] top-[70%]", depth: 24 },
];

/** Glass chips naming the services, floating in depth with the cursor. */
function ServiceChips({
  labels,
  mx,
  my,
  fade,
}: {
  labels: string[];
  mx: MotionValue<number>;
  my: MotionValue<number>;
  fade: MotionValue<number>;
}) {
  return (
    <motion.div style={{ opacity: fade }} className="absolute inset-0 hidden xl:block">
      {labels.map((label, index) => (
        <Chip
          key={label}
          label={label}
          index={index}
          mx={mx}
          my={my}
          {...CHIP_SPOTS[index % CHIP_SPOTS.length]!}
        />
      ))}
    </motion.div>
  );
}

function Chip({
  label,
  index,
  mx,
  my,
  className,
  depth,
}: {
  label: string;
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  className: string;
  depth: number;
}) {
  const Icon = CHIP_ICONS[index % CHIP_ICONS.length]!;
  const spring = { stiffness: 60, damping: 18, mass: 0.6 };
  const x = useSpring(useTransform(mx, [0, 100], [depth, -depth]), spring);
  const y = useSpring(useTransform(my, [0, 100], [depth * 0.7, -depth * 0.7]), spring);

  return (
    <motion.div
      style={{ x, y }}
      className={cn(
        "absolute",
        className,
        (index === 0 || index === 3) && "hero-chip-top",
      )}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 1.2 + index * 0.12 },
          scale: { duration: 0.9, delay: 1.2 + index * 0.12 },
          y: { duration: 5 + index * 0.6, repeat: Infinity, ease: "easeInOut", delay: 2 },
        }}
        className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 py-2 pr-4 pl-2 text-sm text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        <span className="grid size-7 place-items-center rounded-full bg-accent/15 text-accent">
          <Icon className="size-3.5" aria-hidden="true" />
        </span>
        {label}
      </motion.span>
    </motion.div>
  );
}

/** Counts the number part of a stat (e.g. "635+") up from zero once. */
function CountUp({ value, play }: { value: string; play: boolean }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const reduceMotion = usePrefersReducedMotion();
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    if (!target || !play || reduceMotion) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1800);
      setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, target, reduceMotion]);

  if (!match) return <>{value}</>;
  return (
    <>
      <span className="tabular-nums">{current}</span>
      <span className="text-accent">{suffix}</span>
    </>
  );
}

/** Video files for the hero film. Portrait phones get a dedicated 9:16 cut. */
const FILM = {
  landscape: {
    poster: "/videos/home-bg-poster.jpg",
    sources: [{ src: "/videos/home-bg.mp4", type: 'video/mp4; codecs="avc1.640028"' }],
  },
  portrait: {
    poster: "/videos/home-bg-portrait-poster.jpg",
    // Best first: HEVC (iPhone, many Androids), VP9 (Android Chrome), H.264 fallback.
    sources: [
      { src: "/videos/home-bg-portrait-hevc.mp4", type: 'video/mp4; codecs="hvc1"' },
      { src: "/videos/home-bg-portrait-vp9.webm", type: 'video/webm; codecs="vp9"' },
      { src: "/videos/home-bg-portrait.mp4", type: 'video/mp4; codecs="avc1.640028"' },
    ],
  },
};

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Pick the best playable file for this screen and browser (client only). */
function chooseFilm(portrait: boolean) {
  const set = portrait ? FILM.portrait : FILM.landscape;
  const connection = (navigator as Navigator & { connection?: NetworkInformation })
    .connection;
  // Data saver or a very slow connection: keep the still image only.
  if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) {
    return { poster: set.poster, src: undefined };
  }
  const probe = document.createElement("video");
  const source =
    set.sources.find((item) => probe.canPlayType(item.type) !== "") ??
    set.sources[set.sources.length - 1]!;
  return { poster: set.poster, src: source.src };
}

/**
 * Muted looping hotel film behind the hero, in its own colours.
 * - Portrait screens get a 9:16 cut (sharp, nothing stretched); landscape
 *   screens get the Full HD 16:9 file. Only one file is ever downloaded.
 * - Decoding pauses whenever the hero is off screen or the tab is hidden,
 *   so scrolling the rest of the page stays smooth.
 * - Fades in only once real frames are playing (no black flash).
 */
function BackgroundFilm({ play }: { play: boolean }) {
  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const hydrated = useMediaQuery("all");
  const portrait = useMediaQuery("(max-aspect-ratio: 1/1)");
  const film = hydrated ? chooseFilm(portrait) : null;
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  // Is the hero on screen?
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Play only when it matters.
  useEffect(() => {
    const el = ref.current;
    if (!el || !film?.src) return;
    const sync = () => {
      if (play && visible && !reduceMotion && !document.hidden) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [play, visible, reduceMotion, film?.src]);

  return (
    <div
      ref={box}
      className="absolute inset-0 overflow-hidden bg-cover bg-center"
      style={film ? { backgroundImage: `url(${film.poster})` } : undefined}
    >
      {film?.src && (
        <video
          key={film.src}
          ref={ref}
          src={film.src}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          onPlaying={() => setReady(true)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      {/* Light neutral shade at the edges only, so the film keeps its colours */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_22%,rgba(0,0,0,0)_75%,rgba(0,0,0,0.55)_100%)]" />
      {/* Soft shade behind the centred text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_55%_at_50%_48%,rgba(0,0,0,0.55),rgba(0,0,0,0.2)_60%,transparent_85%)] max-md:bg-[radial-gradient(ellipse_95%_60%_at_50%_45%,rgba(0,0,0,0.55),rgba(0,0,0,0.25)_65%,transparent)]" />
    </div>
  );
}
