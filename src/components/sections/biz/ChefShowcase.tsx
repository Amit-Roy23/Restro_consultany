"use client";

import { motion, useInView } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useContent } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * "Live from our kitchen": the chef's videos. The wide showcase film and
 * the vertical live-counter clip play muted while on screen (so the page
 * stays calm) and either can be switched to sound with one tap.
 */
export function ChefShowcase() {
  const { biz } = useContent();
  const t = biz.chef;

  return (
    <section
      id="chef"
      aria-labelledby="chef-heading"
      className="grain relative overflow-hidden bg-background py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(217,120,42,0.16),transparent)]"
      />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>{t.label}</SectionLabel>
            <TextReveal
              id="chef-heading"
              text={t.title}
              className="mt-6 text-5xl md:text-7xl"
            />
          </div>
          <Reveal inView delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg text-foreground/70">{t.intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-end gap-6 lg:grid-cols-12">
          <Clip
            src="/videos/chef-showcase.mp4"
            poster="/videos/chef-showcase-poster.jpg"
            caption={t.showcase}
            className="aspect-video lg:col-span-8"
          />
          <Clip
            src="/videos/chef-live-counter.mp4"
            poster="/videos/chef-live-counter-poster.jpg"
            caption={t.counter}
            className="mx-auto aspect-[9/16] w-full max-w-[17rem] sm:max-w-sm lg:col-span-4 lg:max-w-none"
            delay={0.12}
          />
        </div>
      </Container>
    </section>
  );
}

function Clip({
  src,
  poster,
  caption,
  className,
  delay = 0,
}: {
  src: string;
  poster: string;
  caption: string;
  className?: string;
  delay?: number;
}) {
  const { biz } = useContent();
  const t = biz.chef;
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  // Play while on screen (unless the visitor paused it or prefers less motion).
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (inView && !userPaused && !reduceMotion) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, userPaused, reduceMotion]);

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) {
      setUserPaused(false);
      el.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      el.play().catch(() => {});
    } else {
      setUserPaused(true);
      el.pause();
    }
  };

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-foreground/10",
        className,
      )}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 size-full object-cover"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

      {/* Big play button when paused */}
      {paused && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${t.play} — ${caption}`}
          className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-foreground shadow-xl transition-transform hover:scale-110"
        >
          <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
        </button>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 md:p-6">
        <span className="flex items-center gap-2 font-display text-lg font-semibold md:text-2xl">
          <span className="relative flex size-2.5">
            {!paused && (
              <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
            )}
            <span className="relative size-2.5 rounded-full bg-accent" />
          </span>
          {caption}
        </span>
        <span className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? t.play : t.pause}
            className="grid size-10 place-items-center rounded-full border border-foreground/25 bg-background/50 backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
          >
            {paused ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? t.soundOn : t.soundOff}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold backdrop-blur-md transition-colors",
              muted
                ? "border border-foreground/25 bg-background/50 hover:border-accent hover:text-accent"
                : "bg-accent text-accent-foreground",
            )}
          >
            {muted ? (
              <VolumeX className="size-4" aria-hidden="true" />
            ) : (
              <Volume2 className="size-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{muted ? t.soundOn : t.soundOff}</span>
          </button>
        </span>
      </figcaption>
    </motion.figure>
  );
}
