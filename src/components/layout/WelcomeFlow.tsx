"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useIntro } from "@/components/layout/IntroProvider";
import { type LanguageCode, languages } from "@/i18n/languages";
import { useContent, useLanguage } from "@/i18n/LanguageProvider";
import { getLenis } from "@/lib/smoothScroll";
import { INTRO_KEY } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { StateArt, stateArtCaptions } from "@/components/layout/StateArt";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/**
 * Language picker shown once per session after the loading screen.
 * Picking a language switches the whole site to it and opens the homepage.
 */
export function WelcomeFlow() {
  const { stage, finish } = useIntro();
  const open = stage === "welcome";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="welcome"
          className="fixed inset-0 z-[90]"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            borderBottomLeftRadius: "40% 12%",
            borderBottomRightRadius: "40% 12%",
          }}
          transition={{ duration: 1.1, ease: EASE_IN_OUT }}
          style={{ overflow: "hidden" }}
        >
          <WelcomeSteps onDone={finish} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function WelcomeSteps({ onDone }: { onDone: () => void }) {
  const { welcome } = useContent();
  const { lang, setLanguage, hasChosen } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // storage unavailable
    }
    document.documentElement.classList.remove("is-loading");
    getLenis()?.start();
    window.scrollTo(0, 0);
    onDone();
  }, [onDone]);

  // Picking a language switches the site and goes straight to the homepage.
  const chooseLanguage = async (code: LanguageCode) => {
    await setLanguage(code);
    setTimeout(close, 450);
  };

  // Move focus into the dialog once it appears.
  useEffect(() => {
    const timer = setTimeout(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>("button")
        ?.focus({ preventScroll: true });
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={welcome.title}
      data-lenis-prevent
      className="grain relative flex h-full flex-col overflow-y-auto bg-background bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(217,120,42,0.13),transparent_70%)]"
    >
      <div className="relative flex flex-1 items-center justify-center px-5 py-10 md:px-10">
        <motion.section
          className="relative w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <LanguageStep current={hasChosen ? lang : null} onChoose={chooseLanguage} />
        </motion.section>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Steps                                                              */
/* ------------------------------------------------------------------ */

function Rise({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Step 0 — "Welcome" cycling through every script, then the language grid. */
function LanguageStep({
  current,
  onChoose,
}: {
  current: LanguageCode | null;
  onChoose: (code: LanguageCode) => void;
}) {
  const { welcome } = useContent();
  const [greeting, setGreeting] = useState(0);
  const [picked, setPicked] = useState<LanguageCode | null>(current);

  useEffect(() => {
    const timer = setInterval(
      () => setGreeting((value) => (value + 1) % languages.length),
      1400,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
      <div className="relative h-[1.3em] w-full overflow-hidden font-display text-[clamp(3rem,9vw,6.5rem)] leading-tight font-semibold text-accent">
        <AnimatePresence initial={false}>
          <motion.span
            key={greeting}
            className="absolute inset-x-0 top-0"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            {languages[greeting]?.welcome}
          </motion.span>
        </AnimatePresence>
      </div>
      <Rise delay={0.15}>
        <h2 className="mt-2 text-3xl md:text-5xl">{welcome.title}</h2>
      </Rise>
      <Rise delay={0.25}>
        <p className="mt-4 text-lg text-muted md:text-xl">{welcome.subtitle}</p>
      </Rise>
      <Rise delay={0.35} className="mt-10 w-full">
        <p className="mb-5 eyebrow text-muted">{welcome.chooseLanguage}</p>
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {languages.map((language, index) => {
            const selected = picked === language.code;
            return (
              <motion.li
                key={language.code}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.45 + index * 0.04, ease: EASE_OUT }}
              >
                <button
                  type="button"
                  lang={language.code}
                  aria-pressed={selected}
                  onClick={() => {
                    setPicked(language.code);
                    onChoose(language.code);
                  }}
                  className={cn(
                    "group relative flex h-full w-full flex-col items-start gap-1 overflow-hidden rounded-xl border p-1.5 pb-3 text-left transition-[border-color,background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(217,120,42,0.55)]",
                    selected
                      ? "border-accent bg-accent/15"
                      : "border-foreground/12 bg-surface/50 hover:border-accent/60",
                  )}
                >
                  {/* A famous sight from the state where the language is spoken */}
                  <span className="mb-1.5 block aspect-[16/9] w-full overflow-hidden rounded-lg">
                    <StateArt
                      code={language.code}
                      className="size-full transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </span>
                  <span className="px-2 text-lg font-semibold text-foreground">
                    {language.native}
                  </span>
                  <span className="px-2 text-xs text-muted">{language.english}</span>
                  <span
                    className="px-2 text-[0.65rem] leading-snug text-gold/80"
                    lang="en"
                  >
                    {stateArtCaptions[language.code]}
                  </span>
                  <span
                    className={cn(
                      "absolute top-3 right-3 inline-flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md transition-[opacity,scale] duration-300",
                      selected ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  >
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </Rise>
    </div>
  );
}
