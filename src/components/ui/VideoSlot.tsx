"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

type VideoSlotProps = {
  /** Video file (e.g. "/videos/showreel.mp4"). When missing, the fallback shows. */
  src?: string;
  poster?: ImageAsset;
  /** Rendered instead of the poster image when there is no video yet. */
  fallback?: ReactNode;
  sizes?: string;
  className?: string;
};

/**
 * Placeholder-friendly video: plays a muted, looping clip once a source is
 * set, and shows a still image (or custom fallback) until then.
 */
export function VideoSlot({
  src,
  poster,
  fallback,
  sizes = "100vw",
  className,
}: VideoSlotProps) {
  if (src) {
    return <LoopingVideo src={src} poster={poster} className={className} />;
  }

  if (fallback) return <div className={cn("h-full w-full", className)}>{fallback}</div>;
  if (!poster) return null;

  return (
    <div className={cn("relative h-full w-full", className)}>
      <Image
        src={poster.src}
        alt={poster.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

/** Muted loop that only decodes while on screen and the tab is visible. */
function LoopingVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: ImageAsset;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let onScreen = false;
    const sync = () => {
      if (onScreen && !document.hidden) el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={cn("h-full w-full object-cover", className)}
      src={src}
      poster={poster?.src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={poster?.alt}
    />
  );
}
