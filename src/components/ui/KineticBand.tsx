"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/** Wrap a value into [min, max). */
const wrap = (min: number, max: number, value: number) =>
  ((((value - min) % (max - min)) + (max - min)) % (max - min)) + min;

/**
 * A large outlined text band that drifts sideways and speeds up / tilts with
 * the scroll speed. Two rows run in opposite directions.
 */
export function KineticBand({
  phrases,
  className,
}: {
  phrases: string[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden border-y border-foreground/10 bg-background py-6 md:py-10",
        className,
      )}
    >
      <Row phrases={phrases} speed={-2.2} />
      <Row phrases={[...phrases].reverse()} speed={1.6} outline />
    </div>
  );
}

function Row({
  phrases,
  speed,
  outline = false,
}: {
  phrases: string[];
  speed: number;
  outline?: boolean;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2500, 0, 2500], [8, 0, -8]);
  const direction = useRef(1);
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    const move = speed * direction.current * (delta / 1000) * (1 + Math.abs(b));
    baseX.set(baseX.get() + move);
  });

  const copy = [...phrases, ...phrases];

  return (
    <motion.div
      style={{ skewX: reduceMotion ? 0 : skew }}
      className="flex whitespace-nowrap"
    >
      <motion.div style={{ x }} className="flex shrink-0 items-center">
        {[0, 1].map((half) => (
          <span key={half} className="flex shrink-0 items-center">
            {copy.map((phrase, index) => (
              <span
                key={`${half}-${index}`}
                className={cn(
                  "flex items-center font-display text-4xl leading-[1.2] font-semibold sm:text-5xl md:text-8xl",
                  outline
                    ? "text-transparent [-webkit-text-stroke:1px_rgba(217,120,42,0.7)]"
                    : "text-foreground/90",
                )}
              >
                <span className="px-6 md:px-10">{phrase}</span>
                <span className="text-accent">✦</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
