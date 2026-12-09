"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { type LaunchStage, launchProjects } from "@/content/launches";
import { useContent } from "@/i18n/LanguageProvider";
import { getLenis } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "Launch diary": real photos from recent launches, told in the order a
 * launch happens (branding → training → recipe trials → food shoot →
 * handover), ending on the 6 months of free support that follows.
 * One photo per moment, each cropped to a fixed ratio, in an even grid.
 * Hovering or tapping a stage highlights its photos; photos open full size.
 */
export function LaunchDiary() {
  const { biz } = useContent();
  const t = biz.launches;
  const dahi = biz.dahi; // shared lightbox labels (close / previous / next / open)
  const [projectIndex, setProjectIndex] = useState(0);
  const [focus, setFocus] = useState<LaunchStage | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const project = launchProjects[projectIndex]!;
  const copy = t.projects[projectIndex]!;
  const photos = project.photos;

  // Stages in launch order, numbered.
  const stages = useMemo(
    () => [...new Set(photos.map((photo) => photo.stage))],
    [photos],
  );
  const stageNumber = (stage: LaunchStage) =>
    String(stages.indexOf(stage) + 1).padStart(2, "0");

  const show = (index: number) => {
    setOpen(index);
    getLenis()?.stop();
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null ? current : (current + delta + photos.length) % photos.length,
      ),
    [photos.length],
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

  // The support card fills whatever is left of the last grid row.
  const cellsAt = (mobile: boolean) =>
    photos.reduce(
      (sum, photo) => sum + (photo.tall || (mobile && photo.wideOnMobile) ? 2 : 1),
      0,
    );
  const fill = (columns: number, cells: number) =>
    columns - (cells % columns || columns) || columns;
  const SPAN = { 1: "col-span-1", 2: "col-span-2", 3: "col-span-3" } as const;
  const MD_SPAN = { 1: "md:col-span-1", 2: "md:col-span-2", 3: "md:col-span-3" } as const;
  const supportSpan = {
    mobile: SPAN[fill(2, cellsAt(true)) as 1 | 2],
    desktop: MD_SPAN[fill(project.columns, cellsAt(false)) as 1 | 2 | 3],
  };

  const current = open === null ? null : photos[open]!;
  const caption = (stage: LaunchStage) => `${stageNumber(stage)} · ${t.stages[stage]}`;

  return (
    <section
      id="launches"
      aria-labelledby="launches-heading"
      className="grain relative bg-background py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>{t.label}</SectionLabel>
            <TextReveal
              as="h2"
              id="launches-heading"
              text={t.title}
              className="mt-6 text-5xl md:text-7xl"
            />
          </div>
          <Reveal inView delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg text-foreground/70">{t.intro}</p>
          </Reveal>
        </div>

        {/* Project tabs */}
        <div role="tablist" aria-label={t.label} className="mt-12 flex flex-wrap gap-3">
          {t.projects.map((item, index) => {
            const selected = index === projectIndex;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setProjectIndex(index);
                  setFocus(null);
                }}
                className={cn(
                  "rounded-2xl border px-5 py-3 text-left transition-colors duration-300",
                  selected
                    ? "border-accent bg-accent/15"
                    : "border-foreground/12 bg-surface/40 hover:border-accent/50",
                )}
              >
                <span className="block font-display text-lg font-semibold">{item.name}</span>
                <span className="block text-xs text-muted">
                  {item.type} · {launchProjects[index]!.photos.length} {t.photos}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            role="tabpanel"
            aria-label={copy.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="mt-8 max-w-2xl text-foreground/75">{copy.summary}</p>

            {/* The launch, stage by stage — ending on the free support */}
            <ol className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              {stages.map((stage) => (
                <li key={stage} className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={focus === stage}
                    // Hover previews with a mouse only; on touch a tap toggles.
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setFocus(stage);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") setFocus(null);
                    }}
                    onClick={(event) => {
                      // A mouse already previewed it on hover; taps and keys toggle.
                      if ((event.nativeEvent as PointerEvent).pointerType === "mouse") return;
                      setFocus((value) => (value === stage ? null : stage));
                    }}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 transition-colors",
                      focus === stage
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-foreground/15 text-foreground/80 hover:border-accent/60",
                    )}
                  >
                    <span className="mr-1.5 font-display text-xs opacity-70">
                      {stageNumber(stage)}
                    </span>
                    {t.stages[stage]}
                  </button>
                  <span aria-hidden="true" className="h-px w-4 bg-foreground/25" />
                </li>
              ))}
              <li>
                <Link
                  href="/#support"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold to-accent px-3.5 py-1.5 font-semibold text-black"
                >
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  {t.next}
                </Link>
              </li>
            </ol>

            {/* Photos in an even grid, in launch order. Normal photos are 4:3,
                tall ones (2:3) span two rows, and the support card fills the
                rest of the last row so there are never gaps. */}
            <ul
              className={cn(
                "mt-10 grid grid-cols-2 gap-3 md:gap-4",
                project.columns === 3 && "md:grid-cols-3",
              )}
            >
              {photos.map((photo, index) => {
                const dimmed = focus !== null && focus !== photo.stage;
                return (
                  <motion.li
                    key={photo.src}
                    className={cn(
                      photo.tall ? "row-span-2" : "aspect-[4/3]",
                      photo.wideOnMobile && "max-md:col-span-2",
                    )}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => show(index)}
                      aria-label={`${dahi.open}: ${caption(photo.stage)}`}
                      className={cn(
                        "group relative block size-full overflow-hidden rounded-2xl bg-surface ring-1 ring-foreground/10 transition-[opacity,filter,box-shadow] duration-500 hover:shadow-[0_24px_50px_-20px_rgba(217,120,42,0.45)]",
                        dimmed && "opacity-30 grayscale",
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={`${copy.name} — ${t.stages[photo.stage]}`}
                        fill
                        sizes={
                          project.columns === 3
                            ? "(min-width: 768px) 32vw, 50vw"
                            : "(min-width: 768px) 48vw, 50vw"
                        }
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 pt-10 text-left text-xs font-medium text-white md:text-sm">
                        {caption(photo.stage)}
                      </span>
                      <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <Expand className="size-4" aria-hidden="true" />
                      </span>
                    </button>
                  </motion.li>
                );
              })}

              {/* After the handover: the free support */}
              <li className={cn(supportSpan.mobile, supportSpan.desktop)}>
                <Link
                  href="/#support"
                  className="flex size-full min-h-40 flex-col justify-end rounded-2xl bg-gradient-to-br from-gold via-accent to-[#9a4a18] p-5 text-black md:p-7"
                >
                  <ShieldCheck className="size-7" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl leading-tight font-semibold md:text-3xl">
                    {t.next}
                  </p>
                  <p className="mt-2 max-w-md text-sm text-black/75 md:text-base">{t.nextBody}</p>
                </Link>
              </li>
            </ul>
          </motion.div>
        </AnimatePresence>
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
        aria-label={copy.name}
        className="lead-dialog m-auto w-[min(70rem,calc(100vw-1.5rem))] overflow-visible bg-transparent p-0 outline-none backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && open !== null && (
          <figure className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-black">
              <Image
                key={current.src}
                src={current.src}
                alt={`${copy.name} — ${t.stages[current.stage]}`}
                width={current.width}
                height={current.height}
                sizes="90vw"
                className="mx-auto max-h-[80svh] w-full object-contain"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-white/80">
              <span>
                {copy.name} · {caption(current.stage)}
                <span className="ml-2 text-white/50">
                  {open + 1} / {photos.length}
                </span>
              </span>
              <span className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={dahi.prev}
                  className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={dahi.next}
                  className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label={dahi.close}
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
