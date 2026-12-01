"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { useContent } from "@/i18n/LanguageProvider";
import { getLenis } from "@/lib/smoothScroll";

/** Team photos (from the client's screenshots, de-duplicated). */
const PHOTOS = [
  { src: "/images/team-dahi/team-01.jpg", width: 626, height: 468 },
  { src: "/images/team-dahi/team-02.jpg", width: 636, height: 374 },
  { src: "/images/team-dahi/team-03.jpg", width: 626, height: 386 },
  { src: "/images/team-dahi/team-04.jpg", width: 624, height: 468 },
  { src: "/images/team-dahi/team-05.jpg", width: 626, height: 290 },
  { src: "/images/team-dahi/team-06.jpg", width: 636, height: 354 },
  { src: "/images/team-dahi/team-07.jpg", width: 626, height: 294 },
  { src: "/images/team-dahi/team-08.jpg", width: 624, height: 346 },
  { src: "/images/team-dahi/team-09.jpg", width: 626, height: 286 },
];

/**
 * "Resto Team — Team Dimaag Ka Dahi": every team photo in one clean,
 * even grid. Clicking a photo opens it full size with previous / next.
 */
export function TeamDahi() {
  const { biz } = useContent();
  const t = biz.dahi;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (index: number) => {
    setOpen(index);
    getLenis()?.stop();
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null ? current : (current + delta + PHOTOS.length) % PHOTOS.length,
      ),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open === null ? null : PHOTOS[open]!;

  return (
    <section
      id="team-dahi"
      aria-labelledby="team-dahi-heading"
      className="grain relative bg-background py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>{t.label}</SectionLabel>
            <TextReveal
              id="team-dahi-heading"
              text={t.title}
              className="mt-6 text-5xl md:text-7xl"
            />
          </div>
          <Reveal inView delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg text-foreground/70">{t.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {PHOTOS.map((photo, index) => (
            <motion.li
              key={photo.src}
              // On two-column phones the first photo spans the row, so the grid stays even.
              className={index === 0 ? "col-span-2 md:col-span-1" : undefined}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <button
                type="button"
                onClick={() => show(index)}
                aria-label={`${t.open} ${index + 1}`}
                className="group relative block aspect-[3/2] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10 transition-shadow duration-500 hover:shadow-[0_24px_50px_-20px_rgba(217,120,42,0.45)]"
              >
                <Image
                  src={photo.src}
                  alt={`${t.title} — ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) 32vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </Container>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setOpen(null);
          getLenis()?.start();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        data-lenis-prevent
        aria-label={t.title}
        className="lead-dialog m-auto w-[min(70rem,calc(100vw-1.5rem))] overflow-visible bg-transparent p-0 outline-none backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && open !== null && (
          <figure className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-black">
              <Image
                key={current.src}
                src={current.src}
                alt={`${t.title} — ${open + 1}`}
                width={current.width}
                height={current.height}
                sizes="90vw"
                className="mx-auto max-h-[80svh] w-full object-contain"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm text-white/70">
              <span>
                {t.title} · {open + 1} / {PHOTOS.length}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={t.prev}
                  className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={t.next}
                  className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.close}
                  className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
