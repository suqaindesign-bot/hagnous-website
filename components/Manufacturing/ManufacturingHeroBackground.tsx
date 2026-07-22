"use client";

import { motion } from "framer-motion";

export default function ManufacturingHeroBackground() {
  return (
    <>
      {/* Background */}

      <div className="absolute inset-0 -z-50 overflow-hidden bg-[#fbfdfd]">

        {/* Left Glow */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.55, 0.8, 0.55],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-44 top-10 h-[520px] w-[520px] rounded-full bg-teal-100/60 blur-[170px]"
        />

        {/* Right Glow */}

        <motion.div
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.45, 0.7, 0.45],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-120px] top-24 h-[520px] w-[520px] rounded-full bg-cyan-100/55 blur-[180px]"
        />

        {/* Bottom Glow */}

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-180px] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-orange-100/35 blur-[170px]"
        />

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(to right,#0f172a 1px,transparent 1px),
              linear-gradient(to bottom,#0f172a 1px,transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />

        {/* Animated Ring */}

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            right-[12%]
            top-[18%]
            h-[420px]
            w-[420px]
            rounded-full
            border
            border-teal-100/40
          "
        />

        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            right-[14%]
            top-[20%]
            h-[360px]
            w-[360px]
            rounded-full
            border
            border-cyan-100/40
          "
        />

        {/* Floating Dots */}

        <motion.div
          animate={{
            y: [0, -18, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute left-20 top-44 h-4 w-4 rounded-full bg-teal-300"
        />

        <motion.div
          animate={{
            y: [0, 18, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
          className="absolute right-44 top-60 h-3 w-3 rounded-full bg-cyan-300"
        />

        <motion.div
          animate={{
            y: [0, -14, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="absolute bottom-40 left-1/3 h-5 w-5 rounded-full bg-teal-200"
        />

        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute bottom-52 right-28 h-4 w-4 rounded-full bg-orange-200"
        />

        {/* Fade */}

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(215,248,247,.15) 0%, rgba(255,255,255,.92) 78%)",
          }}
        />

      </div>

      {/* Bottom Fade */}

      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-44 w-full bg-gradient-to-t from-slate-100 via-white to-transparent" />
    </>
  );
}