"use client";

import {
  AnimatePresence,
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ProgressLineProps {
  isMobile?: boolean;
  message: string;
  progress: MotionValue<number>;
  reducedMotion?: boolean;
}

export default function ProgressLine({
  isMobile = false,
  message,
  progress,
  reducedMotion = false,
}: ProgressLineProps) {
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  return (
    <div className="premium-loader__progress absolute inset-x-0 bottom-[max(1.75rem,calc(env(safe-area-inset-bottom)+0.75rem))] z-10 mx-auto w-[min(calc(100%-3rem),calc(100%-env(safe-area-inset-left)-env(safe-area-inset-right)-2rem))] max-w-xs sm:bottom-10">
      <div className="mb-3 flex min-h-5 items-center justify-between gap-3 sm:gap-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={message}
            role="status"
            aria-live="polite"
            initial={
              reducedMotion
                ? false
                : isMobile
                  ? { opacity: 0, y: 4 }
                  : { opacity: 0, y: 4, filter: "blur(3px)" }
            }
            animate={
              isMobile
                ? { opacity: 1, y: 0 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              reducedMotion
                ? undefined
                : isMobile
                  ? { opacity: 0, y: -4 }
                  : { opacity: 0, y: -4, filter: "blur(3px)" }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.28,
              ease: "easeOut",
            }}
            className="premium-loader__message min-w-0 truncate text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500 min-[375px]:text-[9px] min-[375px]:tracking-[0.18em] sm:text-[10px]"
          >
            {message}
          </motion.p>
        </AnimatePresence>
        <span
          aria-hidden="true"
          className="shrink-0 text-[8px] font-extrabold tracking-[0.18em] text-teal-800/45"
        >
          H / BIO
        </span>
      </div>

      <div className="relative h-px overflow-visible bg-slate-200/90">
        <motion.div
          style={{ scaleX, transformOrigin: "left center" }}
          className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-teal-950 via-teal-700 to-cyan-600 shadow-[0_0_12px_rgba(13,148,136,.28)] will-change-transform"
        >
          <span className="absolute -right-px top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-teal-700 shadow-[0_0_10px_rgba(13,148,136,.65)]" />
        </motion.div>
      </div>
    </div>
  );
}
