"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe2, Mail, Send } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { siteConfig } from "@/config/site";
import { hospiverseMarkets } from "@/content/hospiverse";
import { WORLD_PINS, WORLD_VIEWBOX } from "@/content/worldMap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useContent } from "@/i18n/LanguageProvider";
import { en } from "@/i18n/messages/en";
import { cn } from "@/lib/utils";

const EN = en.biz.hospiverse;
const OTHER = "other";

/**
 * Resto Hospiverse: international markets as a "departure board" (one country
 * per line, with its live local time) beside the enquiry form. Choosing a
 * country on the board selects it in the form.
 */
export function HospiverseSection() {
  const { biz } = useContent();
  const { hospiverse: h, lead } = biz;
  const [country, setCountry] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const now = useClock();

  const pick = (index: number) => {
    setCountry(String(index));
    // On small screens the form sits below the board: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({
      preventScroll: true,
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim() || "—";
    const countryIndex = Number(data.get("country"));
    const countryName =
      data.get("country") === OTHER
        ? EN.otherCountry
        : (EN.countries[countryIndex] ?? "—");
    const type = en.biz.lead.fields.types[Number(data.get("type"))] ?? "—";

    const lines = [
      `${EN.fields.name}: ${get("name")}`,
      `${EN.fields.country}: ${countryName}`,
      `${EN.fields.email}: ${get("email")}`,
      `${EN.fields.phone}: ${get("phone")}`,
      `${EN.fields.businessType}: ${type}`,
      "",
      `${EN.fields.plan}:`,
      get("plan"),
    ];
    const subject = `Resto Hospiverse enquiry — ${countryName} — ${get("name")}`;
    const link = document.createElement("a");
    link.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    link.click();
  };

  const field =
    "mt-1.5 h-12 w-full rounded-xl border border-foreground/15 bg-background/70 px-4 text-foreground placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";
  const label = "text-sm text-foreground/80";

  return (
    <section
      id="hospiverse"
      aria-labelledby="hospiverse-heading"
      className="grain relative scroll-mt-4 overflow-clip bg-background py-24 md:py-32"
    >
      <WorldBackdrop />

      <Container className="relative">
        <SectionLabel>
          <span className="inline-flex items-center gap-2">
            <Globe2 className="size-4 text-accent" aria-hidden="true" />
            {h.label}
          </span>
        </SectionLabel>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal
              id="hospiverse-heading"
              text={h.label}
              className="text-5xl md:text-7xl"
            />
            <Reveal inView delay={0.15}>
              <p className="mt-6 font-display text-2xl leading-snug text-gold italic md:text-3xl">
                {h.tagline}
              </p>
            </Reveal>
          </div>
          <Reveal inView delay={0.1} className="lg:col-span-7">
            <WorldMap
              names={h.countries}
              selected={country === "" ? null : Number(country)}
              onPick={pick}
            />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Departure board */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 border-b border-gold/30 pb-4">
              <h3 className="eyebrow text-gold">{h.marketsLabel}</h3>
              <span className="hidden eyebrow text-muted sm:block">{h.localTime}</span>
            </div>
            <ol>
              {h.countries.map((name, index) => {
                const market = hospiverseMarkets[index];
                const selected = country === String(index);
                return (
                  <motion.li
                    key={market?.code ?? name}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => pick(index)}
                      aria-pressed={selected}
                      className={cn(
                        "group relative flex w-full items-center gap-4 overflow-hidden border-b border-border py-4 text-left transition-colors md:gap-6 md:py-5",
                        selected ? "text-accent" : "text-foreground hover:text-accent",
                      )}
                    >
                      {/* gold sweep on hover / selection */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-0 -z-10 origin-left bg-gradient-to-r from-accent/15 via-accent/5 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                      <span className="w-8 font-display text-sm text-gold tabular-nums md:w-10 md:text-base">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-3xl leading-none font-semibold transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                        {name}
                      </span>
                      <span className="hidden rounded-md border border-gold/30 px-2 py-1 font-mono text-xs tracking-widest text-gold sm:inline-block">
                        {market?.code}
                      </span>
                      <span className="w-14 text-right font-mono text-sm text-muted tabular-nums md:w-16 md:text-base">
                        {now && market ? formatTime(now, market.timeZone) : "--:--"}
                      </span>
                      <ArrowUpRight
                        className="size-5 shrink-0 text-gold opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </motion.li>
                );
              })}
            </ol>
            <p className="mt-4 text-sm text-muted">{h.selectHint}</p>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <form
                ref={formRef}
                onSubmit={onSubmit}
                className="scroll-mt-24 rounded-3xl border border-gold/25 bg-surface/80 p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] backdrop-blur-md md:p-8"
              >
                <h3 className="font-display text-3xl font-semibold md:text-4xl">
                  {h.formTitle}
                </h3>
                <p className="mt-3 text-foreground/70">{h.formNote}</p>

                <div className="mt-7 grid gap-4">
                  <label className="block">
                    <span className={label}>{h.fields.name} *</span>
                    <input name="name" required autoComplete="name" className={field} />
                  </label>
                  <label className="block">
                    <span className={label}>{h.fields.country} *</span>
                    <select
                      name="country"
                      required
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                      className={field}
                    >
                      <option value="" disabled>
                        {lead.fields.choose}
                      </option>
                      {h.countries.map((name, index) => (
                        <option key={name} value={index}>
                          {name}
                        </option>
                      ))}
                      <option value={OTHER}>{h.otherCountry}</option>
                    </select>
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className={label}>{h.fields.email} *</span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className={field}
                      />
                    </label>
                    <label className="block">
                      <span className={label}>{h.fields.phone} *</span>
                      <input
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        className={field}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className={label}>{h.fields.businessType} *</span>
                    <select name="type" required defaultValue="" className={field}>
                      <option value="" disabled>
                        {lead.fields.choose}
                      </option>
                      {lead.fields.types.map((type, index) => (
                        <option key={type} value={index}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className={label}>{h.fields.plan} *</span>
                    <textarea
                      name="plan"
                      rows={4}
                      required
                      className={cn(field, "h-auto resize-y py-3")}
                    />
                  </label>
                </div>

                <Magnetic className="mt-7 block">
                  <button
                    type="submit"
                    className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-8 font-semibold text-accent-foreground shadow-[0_18px_40px_-14px_rgba(217,120,42,0.6)] transition-colors hover:bg-foreground"
                  >
                    {h.submit}
                    <Send
                      className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>
                <p className="mt-4 flex items-start gap-2 text-xs text-muted">
                  <Mail className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {lead.mailHint}
                </p>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Ticks once a minute; null until mounted so server and client markup match. */
function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

function formatTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date);
}

/** Crop of the world map that holds India and every market (map units). */
const CROP = { x: 54, y: 6, width: 80, height: 46 };

/**
 * Framed atlas panel: dotted map, India as the hub, gold flight arcs out to
 * each market with travelling sparks and pulsing pins. Pins are clickable and
 * the market picked on the board (or here) lights up.
 */
function WorldMap({
  names,
  selected,
  onPick,
}: {
  names: string[];
  selected: number | null;
  onPick: (index: number) => void;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const { width, height } = WORLD_VIEWBOX;
  const hub = WORLD_PINS.IN!;

  /** A curved route from the hub, bowing upward like a flight path. */
  const arc = ([x, y]: [number, number]) => {
    const mx = (hub[0] + x) / 2;
    const my =
      (hub[1] + y) / 2 - Math.max(2.5, Math.hypot(x - hub[0], y - hub[1]) * 0.32);
    return `M${hub[0]} ${hub[1]} Q${mx} ${my} ${x} ${y}`;
  };

  return (
    <figure className="relative overflow-hidden rounded-3xl border border-gold/20 bg-[radial-gradient(ellipse_at_70%_55%,rgba(217,120,42,0.14),transparent_70%)] p-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
      {/* corner ticks, like an atlas plate */}
      {[
        "top-3 left-3 border-t border-l",
        "top-3 right-3 border-t border-r",
        "bottom-3 left-3 border-b border-l",
        "bottom-3 right-3 border-b border-r",
      ].map((c) => (
        <span
          key={c}
          aria-hidden="true"
          className={cn("absolute size-4 border-gold/50", c)}
        />
      ))}
      <svg
        viewBox={`${CROP.x} ${CROP.y} ${CROP.width} ${CROP.height}`}
        className="block w-full"
        role="img"
        aria-label={`India — ${names.join(", ")}`}
      >
        <defs>
          <linearGradient id="hv-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d9782a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#cfa25e" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="hv-glow">
            <stop offset="0" stopColor="#d9782a" stopOpacity="0.6" />
            <stop offset="1" stopColor="#d9782a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <image
          href="/images/world-dots.svg"
          x="0"
          y="0"
          width={width}
          height={height}
          opacity="0.3"
        />

        {hospiverseMarkets.map((market, index) => {
          const pin = WORLD_PINS[market.code];
          if (!pin) return null;
          const active = selected === index;
          const d = arc(pin);
          return (
            <g key={market.code}>
              <motion.path
                d={d}
                fill="none"
                stroke="url(#hv-route)"
                strokeWidth={active ? 0.32 : 0.16}
                strokeLinecap="round"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{
                  pathLength: 1,
                  opacity: active || selected === null ? 0.9 : 0.35,
                }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 1.6,
                  delay: 0.3 + index * 0.12,
                  ease: [0.65, 0, 0.35, 1],
                }}
              />
              {!reduceMotion && (
                <circle r="0.3" fill="#f3d9a8">
                  <animateMotion
                    dur={`${3 + (index % 4) * 0.5}s`}
                    begin={`${1.8 + index * 0.35}s`}
                    repeatCount="indefinite"
                    path={d}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="spline"
                    keySplines="0.45 0 0.55 1"
                  />
                </circle>
              )}
              <g
                role="button"
                tabIndex={-1}
                onClick={() => onPick(index)}
                className="cursor-pointer"
              >
                <circle
                  cx={pin[0]}
                  cy={pin[1]}
                  r={active ? 3 : 1.8}
                  fill="url(#hv-glow)"
                />
                <circle
                  cx={pin[0]}
                  cy={pin[1]}
                  r={active ? 0.7 : 0.45}
                  fill={active ? "#f3d9a8" : "#d9782a"}
                  className={cn(!reduceMotion && "hv-pulse")}
                  style={{ animationDelay: `${index * 0.3}s` }}
                />
                <text
                  x={pin[0] + (LABEL_LEFT.has(market.code) ? -1.1 : 1.1)}
                  y={pin[1] + (LABEL_BELOW.has(market.code) ? 1.9 : -0.9)}
                  textAnchor={LABEL_LEFT.has(market.code) ? "end" : "start"}
                  fontSize={active ? 1.7 : 1.35}
                  fill={active ? "#f3d9a8" : "rgba(243,237,228,0.75)"}
                  className="font-sans"
                  style={{ letterSpacing: "0.04em" }}
                >
                  {names[index]}
                </text>
              </g>
            </g>
          );
        })}

        {/* India hub */}
        <circle cx={hub[0]} cy={hub[1]} r="3.2" fill="url(#hv-glow)" />
        <circle cx={hub[0]} cy={hub[1]} r="0.8" fill="#f3ede4" />
        <circle
          cx={hub[0]}
          cy={hub[1]}
          r="1.5"
          fill="none"
          stroke="#d9782a"
          strokeWidth="0.14"
          className={cn(!reduceMotion && "hv-ring")}
        />
        <text
          x={hub[0] - 1.2}
          y={hub[1] + 2.4}
          textAnchor="end"
          fontSize="1.6"
          fontWeight="600"
          fill="#f3ede4"
          className="font-sans"
        >
          India
        </text>
      </svg>
    </figure>
  );
}

/** Label placement so close neighbours (Gulf, Bengal) don't collide. */
const LABEL_LEFT = new Set(["QA", "SA", "MV", "NP"]);
const LABEL_BELOW = new Set(["SA", "MV", "ID", "BD", "TH"]);

/** Very faint dotted world behind the whole section, for atmosphere. */
function WorldBackdrop() {
  const { width, height } = WORLD_VIEWBOX;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_70%,transparent)]"
    >
      <div
        className="absolute top-[30%] left-1/2 w-[260%] -translate-x-1/2 sm:w-[180%] lg:w-[130%]"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/world-dots.svg"
          alt=""
          className="absolute inset-0 size-full opacity-[0.06]"
        />
      </div>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(243,237,228,0.03)_0_1px,transparent_1px_120px)]" />
    </div>
  );
}
