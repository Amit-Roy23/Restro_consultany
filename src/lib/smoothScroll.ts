import type Lenis from "lenis";

/** The active smooth-scroll instance (null when disabled, e.g. reduced motion). */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/** Smoothly scroll to an element on the current page by id. */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const lenis = instance;
  if (lenis) lenis.scrollTo(target, { offset: -80 });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}
