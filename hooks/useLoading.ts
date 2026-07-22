"use client";

import { animate, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";

export const loadingMessages = [
  "Preparing experience",
  "Loading product intelligence",
  "Initializing healthcare platform",
  "Building trust into every detail",
  "Finalizing interface",
  "Ready.",
] as const;

export type LoadingPhase = "loading" | "exiting" | "complete";

const delay = (duration: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, duration));

export default function useLoading(disabled = false) {
  /* SSR-safe (unlike framer's useReducedMotion, which reads the media query on
     the first client render and causes a hydration mismatch — React #418 — for
     reduced-motion users, e.g. Android battery-saver mode). */
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const progress = useMotionValue(0);
  const [phase, setPhase] = useState<LoadingPhase>("loading");
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    let isActive = true;
    const timers: number[] = [];
    const startedAt = performance.now();
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousTouchAction = body.style.touchAction;

    /* The server renders html[data-brand-loading] unconditionally (it can't
       know the viewport, and the attribute must be in the server HTML so
       hydration matches). When the loader doesn't run — mobile (CSS in
       animations.css already neutralizes the attribute's scroll-lock and
       hero-hold below 768px) — drop the attribute now instead of waiting
       for the layout failsafe timeout. */
    if (disabled || isMobile) {
      delete document.documentElement.dataset.brandLoading;
      return;
    }

    document.documentElement.dataset.brandLoading = "true";
    body.setAttribute("aria-busy", "true");
    body.style.overflow = "hidden";
    body.style.touchAction = "none";

    const openingProgress = animate(progress, prefersReducedMotion ? 100 : 84, {
      duration: prefersReducedMotion ? 0.01 : isMobile ? 1.85 : 2.15,
      ease: [0.22, 1, 0.36, 1],
    });

    const completeLoader = async () => {
      if (prefersReducedMotion) {
        await delay(420);
        if (!isActive) return;
        setMessageIndex(loadingMessages.length - 1);
        document.documentElement.dataset.brandReveal = "true";
        setPhase("exiting");
        await delay(220);
        if (isActive) setPhase("complete");
        return;
      }

      loadingMessages.slice(1, -1).forEach((_, index) => {
        timers.push(
          window.setTimeout(
            () => {
              if (isActive) setMessageIndex(index + 1);
            },
            430 * (index + 1),
          ),
        );
      });

      const windowReady =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((resolve) =>
              window.addEventListener("load", () => resolve(), { once: true }),
            );
      const fontsReady = document.fonts?.ready ?? Promise.resolve();

      await Promise.race([
        Promise.all([windowReady, fontsReady]),
        delay(isMobile ? 650 : 850),
      ]);
      await delay(
        Math.max(0, (isMobile ? 1950 : 2200) - (performance.now() - startedAt)),
      );

      if (!isActive) return;
      await animate(progress, 100, {
        duration: isMobile ? 0.3 : 0.34,
        ease: [0.22, 1, 0.36, 1],
      });

      if (!isActive) return;
      setMessageIndex(loadingMessages.length - 1);
      await delay(isMobile ? 140 : 160);

      if (!isActive) return;
      document.documentElement.dataset.brandReveal = "true";
      setPhase("exiting");
      await delay(isMobile ? 720 : 820);

      if (isActive) setPhase("complete");
    };

    void completeLoader();

    return () => {
      isActive = false;
      openingProgress.stop();
      timers.forEach((timer) => window.clearTimeout(timer));
      delete document.documentElement.dataset.brandLoading;
      delete document.documentElement.dataset.brandReveal;
      body.removeAttribute("aria-busy");
      body.style.overflow = previousOverflow;
      body.style.touchAction = previousTouchAction;
    };
  }, [disabled, prefersReducedMotion, progress]);

  useEffect(() => {
    if (phase !== "complete") return;

    const body = document.body;
    delete document.documentElement.dataset.brandLoading;
    body.removeAttribute("aria-busy");
    body.style.overflow = "";
    body.style.touchAction = "";

    /* Remove `data-brand-reveal` once the hero-rise animation (0.9s) is done.
       Left in place, its filled `transform` keeps #main-content a containing
       block for position:fixed descendants (breaks mobile nav overlays). */
    const revealCleanup = window.setTimeout(() => {
      delete document.documentElement.dataset.brandReveal;
    }, 1000);
    return () => window.clearTimeout(revealCleanup);
  }, [phase]);

  return {
    isVisible: phase !== "complete",
    isExiting: phase === "exiting",
    message: loadingMessages[messageIndex],
    phase,
    prefersReducedMotion,
    progress,
  };
}
