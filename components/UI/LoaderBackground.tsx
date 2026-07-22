"use client";

import { motion } from "framer-motion";

interface LoaderBackgroundProps {
  isMobile?: boolean;
  reducedMotion?: boolean;
}

const particles = [
  { left: "11%", top: "18%", size: 38, delay: 0.1, duration: 7.4 },
  { left: "23%", top: "72%", size: 24, delay: 0.8, duration: 6.8 },
  { left: "34%", top: "29%", size: 18, delay: 1.2, duration: 8.2 },
  { left: "68%", top: "20%", size: 30, delay: 0.4, duration: 7.8 },
  { left: "78%", top: "69%", size: 42, delay: 1.5, duration: 8.6 },
  { left: "89%", top: "38%", size: 20, delay: 0.7, duration: 6.9 },
  { left: "58%", top: "82%", size: 16, delay: 1.8, duration: 7.2 },
  { left: "8%", top: "52%", size: 14, delay: 1.1, duration: 8.8 },
] as const;

export default function LoaderBackground({
  isMobile = false,
  reducedMotion = false,
}: LoaderBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(204,251,241,.5),transparent_29%),radial-gradient(circle_at_14%_18%,rgba(207,250,254,.24),transparent_23%),radial-gradient(circle_at_84%_78%,rgba(209,250,229,.28),transparent_25%)]" />

      {/* Ambient glow — on mobile the animated blob is static and its blur is
          halved: a 90px blur over a 360px+ surface re-rasterizes every frame
          on phone GPUs and was the main jank source on real Android devices.
          Desktop (md+) keeps the original 90px drifting blob exactly. */}
      {!isMobile && (
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { x: ["-8%", "8%", "-8%"], y: ["-4%", "5%", "-4%"] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[22%] top-[8%] hidden h-[55vw] max-h-[680px] min-h-[360px] w-[55vw] max-w-[680px] min-w-[360px] rounded-full bg-teal-100/30 blur-[90px] will-change-transform md:block"
        />
      )}
      <div className="absolute left-[16%] top-[10%] h-[72vw] max-h-[400px] min-h-[280px] w-[72vw] max-w-[400px] min-w-[280px] rounded-full bg-teal-100/30 blur-[45px] md:hidden" />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(circle at center,black 0%,rgba(0,0,0,.7) 35%,transparent 78%)",
        }}
      />

      {/* Light sweep — desktop only. A viewport-tall blur-3xl band animating
          horizontally is too expensive on mobile GPUs; phones get a static
          faint band instead so the composition still reads the same. */}
      {!isMobile && (
        <motion.div
          animate={reducedMotion ? undefined : { x: ["-35%", "35%", "-35%"] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-y-1/4 left-[32%] hidden w-[18%] rotate-[18deg] bg-gradient-to-r from-transparent via-teal-100/25 to-transparent blur-3xl will-change-transform md:block"
        />
      )}
      <div className="absolute -inset-y-1/4 left-[32%] w-[18%] rotate-[18deg] bg-gradient-to-r from-transparent via-teal-100/20 to-transparent blur-2xl md:hidden" />

      {!reducedMotion &&
        !isMobile &&
        particles.map((particle, index) => (
          <motion.span
            key={`${particle.left}-${particle.top}`}
            className="absolute hidden rounded-full border border-teal-900/[0.08] md:block"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -10, 0],
              x: [0, index % 2 === 0 ? 6 : -6, 0],
              opacity: [0.16, 0.34, 0.16],
              rotate: [0, index % 2 === 0 ? 8 : -8, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-700/25" />
            <span className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-700/15" />
          </motion.span>
        ))}

      <div className="absolute inset-x-[12%] top-[13%] h-px bg-gradient-to-r from-transparent via-teal-900/[0.07] to-transparent" />
      <div className="absolute inset-x-[22%] bottom-[16%] h-px bg-gradient-to-r from-transparent via-cyan-900/[0.05] to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.8),transparent_33%,transparent_67%,rgba(255,255,255,.7))]" />
    </div>
  );
}
