"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useContent } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Mode = "idle" | "link" | "media" | "hidden";

const INTERACTIVE = "a, button, [role='button'], select, label, summary";
const TEXT_INPUT = "input, textarea, [contenteditable='true']";

/**
 * Desktop-only cursor companion: a soft ring that trails the pointer, grows
 * over links and buttons, and becomes a "View" bubble over clickable photos
 * and videos. The system cursor stays visible, so nothing is lost.
 */
export function CursorFollower() {
  const enabled = useMediaQuery(
    "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
  );
  const { biz } = useContent();
  const [mode, setMode] = useState<Mode>("hidden");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 36, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      if (!target || target.closest(TEXT_INPUT)) {
        setMode("hidden");
        return;
      }
      const interactive = target.closest(INTERACTIVE);
      if (interactive) {
        setMode(interactive.querySelector("img, video") ? "media" : "link");
      } else {
        setMode("idle");
      }
    };
    const onLeave = () => setMode("hidden");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "media" ? 84 : mode === "link" ? 56 : 30;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[80]"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          opacity: mode === "hidden" ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className={cn(
          "grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-colors duration-300",
          mode === "media"
            ? "border-transparent bg-accent text-accent-foreground"
            : mode === "link"
              ? "border-accent/70 bg-accent/10"
              : "border-foreground/40 mix-blend-difference",
        )}
      >
        <motion.span
          animate={{
            opacity: mode === "media" ? 1 : 0,
            scale: mode === "media" ? 1 : 0.6,
          }}
          className="text-xs font-semibold tracking-wide uppercase"
        >
          {biz.ui.view}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
