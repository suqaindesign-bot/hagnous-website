"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

interface BrandRevealProps {
  isExiting?: boolean;
  reducedMotion?: boolean;
}

const brandName = "HAGNOUS BIOCEUTICAL";

const letters: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.72,
      staggerChildren: 0.038,
    },
  },
};

const letter: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BrandReveal({
  isExiting = false,
  reducedMotion = false,
}: BrandRevealProps) {
  return (
    <motion.div
      initial={false}
      animate={
        isExiting
          ? {
              opacity: 0,
              scale: 1.05,
            }
          : {
              opacity: 1,
              scale: 1,
            }
      }
      transition={{
        duration: reducedMotion ? 0.15 : 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="premium-loader__brand relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center will-change-transform"
    >
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: -6 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          y: 0,
        }}
        transition={{
          duration: 0.55,
          delay: reducedMotion ? 0 : 0.18,
        }}
        className="premium-loader__eyebrow mb-7 text-[8px] font-extrabold uppercase tracking-[0.34em] text-teal-900/45 sm:mb-8 sm:text-[9px]"
      >
        Science&nbsp;&nbsp;•&nbsp;&nbsp;Quality&nbsp;&nbsp;•&nbsp;&nbsp;Trust
      </motion.p>

      <motion.div
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.92,
                filter: "blur(10px)",
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.85,
          delay: 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="premium-loader__logo-shell relative isolate flex h-[clamp(6rem,28vw,8rem)] w-[clamp(6rem,28vw,8rem)] items-center justify-center overflow-hidden rounded-full"
      >
        <motion.div
          animate={
            reducedMotion || isExiting
              ? undefined
              : {
                  scale: [1, 1.006, 1],
                  opacity: [0.88, 1, 0.88],
                }
          }
          transition={{
            duration: 3.2,
            delay: 1.15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="premium-loader__logo-glow absolute inset-3 rounded-full bg-teal-200/30 blur-xl will-change-transform"
        />

       <div className="premium-loader__logo-card absolute inset-0 rounded-full overflow-hidden border border-white/70 bg-white shadow-[0_18px_45px_rgba(15,118,110,.16)]" />
       <div className="absolute inset-[10px] rounded-full border border-amber-400/25" />

        <Image
          data-brand-logo-source
          src="/logos/hagnous-logo.png"
          alt="Hagnous Bioceutical"
          width={150}
          height={128}
          priority
          draggable={false}
         className="relative z-10 block h-[74%] w-[74%] object-contain object-center select-none"
        />
      </motion.div>

      <motion.p
        variants={reducedMotion ? undefined : letters}
        initial={reducedMotion ? false : "hidden"}
        animate="visible"
        aria-label={brandName}
        className="premium-loader__name mt-7 max-w-full whitespace-nowrap font-[family-name:var(--font-plus-jakarta)] text-[clamp(.58rem,3.2vw,.94rem)] font-extrabold tracking-[0.18em] text-slate-950 min-[375px]:tracking-[0.24em] sm:mt-8 sm:tracking-[0.3em]"
      >
        {brandName.split("").map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            variants={reducedMotion ? undefined : letter}
            aria-hidden="true"
            className="premium-loader__letter inline-block"
          >
            {character === " " ? "\u00A0" : character}
          </motion.span>
        ))}
      </motion.p>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scaleX: 0.5 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          scaleX: 1,
        }}
        transition={{
          duration: 0.65,
          delay: reducedMotion ? 0 : 1.15,
          ease: "easeOut",
        }}
        className="mt-5 h-px w-12 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent sm:mt-6"
      />

      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 7 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
          delay: reducedMotion ? 0 : 1.35,
          ease: "easeOut",
        }}
        className="mt-4 text-xs font-semibold tracking-[0.16em] text-slate-500 sm:text-sm"
      >
        Fostering Values
      </motion.p>
    </motion.div>
  );
}