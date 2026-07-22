"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
} from "lucide-react";

export default function ManufacturingHeroRight() {
  return (
    <div className="relative ml-auto h-[720px] w-full overflow-visible">

      {/* Background Glow */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[120px]
          bottom-[120px]
          h-[420px]
          w-[420px]
          rounded-full
          bg-gradient-to-br
          from-teal-200/40
          via-cyan-100/30
          to-emerald-100/30
          blur-[110px]
          -z-10
        "
      />

      {/* Premium Glass Frame */}

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: .9,
          delay: .2,
        }}
        className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2
          h-[610px]
          w-[640px]
          overflow-hidden
          rounded-[46px]
          border
          border-white/70
          bg-white/65
          shadow-[0_45px_90px_rgba(15,23,42,.12)]
          backdrop-blur-3xl
        "
      >

        {/* Highlight */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,transparent_72%)] opacity-90" />

        {/* Glass Shine */}

        <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-white/40 to-transparent" />

        {/* Manufacturing Image */}

        <div className="relative h-full w-full">

          <Image
            src="/manufacturing/hero-manufacturing.jpg"
            alt="Manufacturing Facility"
            fill
            priority
            className="object-cover object-center"
          />

        </div>

      </motion.div>

      {/* WHO GMP Badge */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: .8,
          delay: .5,
        }}
        whileHover={{
          y: -6,
        }}
        className="
          absolute
          left-[-20px]
          top-[55px]
          z-50
          rounded-[24px]
          border
          border-white/70
          bg-white/85
          px-6
          py-5
          backdrop-blur-3xl
          shadow-[0_35px_80px_rgba(15,23,42,.15)]
        "
      >

        <div className="flex items-center gap-4">

          <div
            className="
              rounded-2xl
              bg-gradient-to-br
              from-teal-100
              to-cyan-100
              p-3
            "
          >

            <BadgeCheck
              size={28}
              className="text-teal-700"
            />

          </div>

          <div>

            <h4 className="text-xl font-bold text-slate-900">
              WHO GMP
            </h4>

            <p className="mt-1 text-sm text-slate-600">
              Certified Facility
            </p>

          </div>

        </div>

      </motion.div>

      {/* Bottom Glass Strip */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1,
        }}
        className="
          absolute
          bottom-[25px]
          left-1/2
          z-[70]
          flex
          -translate-x-1/2
          items-center
          gap-10
          rounded-full
          border
          border-white/60
          bg-white/75
          px-8
          py-4
          backdrop-blur-3xl
          shadow-[0_20px_50px_rgba(15,23,42,.15)]
        "
      >

        <div className="text-center">

          <h4 className="text-2xl font-black text-teal-700">

            20+

          </h4>

          <p className="mt-1 text-xs font-semibold uppercase tracking-[2px] text-slate-500">

            Years

          </p>

        </div>

        <div className="h-10 w-px bg-slate-200" />

        <div className="text-center">

          <h4 className="text-2xl font-black text-teal-700">

            GMP

          </h4>

          <p className="mt-1 text-xs font-semibold uppercase tracking-[2px] text-slate-500">

            Certified

          </p>

        </div>

        <div className="h-10 w-px bg-slate-200" />

        <div className="text-center">

          <h4 className="text-2xl font-black text-teal-700">

            100%

          </h4>

          <p className="mt-1 text-xs font-semibold uppercase tracking-[2px] text-slate-500">

            Quality

          </p>

        </div>

      </motion.div>

    </div>
  );
}
