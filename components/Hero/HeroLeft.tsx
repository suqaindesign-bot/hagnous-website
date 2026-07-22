"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

const assurances = [
  { icon: ShieldCheck, title: "Quality first", detail: "Strict standards" },
  { icon: BadgeCheck, title: "WHO-GMP", detail: "Certified partners" },
  { icon: FlaskConical, title: "Science led", detail: "Focused formulations" },
];

export default function HeroLeft() {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <div className="relative z-10 min-w-0">
      <motion.div
        {...reveal(0)}
        className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/80 px-3.5 py-2 text-[11px] font-bold tracking-wide text-teal-800 shadow-sm backdrop-blur sm:px-4 sm:text-xs"
      >
        <Sparkles aria-hidden="true" size={15} />
        Fostering values through science
      </motion.div>

      <motion.h1
        {...reveal(0.08)}
        className="mt-6 max-w-[760px] text-[clamp(2.45rem,11.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950 sm:mt-7"
      >
        Advanced care for
        <span className="mt-2 block bg-gradient-to-r from-teal-800 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
          healthier skin.
        </span>
      </motion.h1>

      <motion.p
        {...reveal(0.16)}
        className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-7 sm:text-base sm:leading-8 xl:text-lg"
      >
        Premium dermatology and skincare solutions developed with a clear focus on
        quality, safety, consistency, and lasting trust.
      </motion.p>

      <motion.div {...reveal(0.24)} className="mt-7 grid gap-3 min-[430px]:grid-cols-2 sm:mt-9 sm:flex sm:flex-wrap">
        <Link
          href="/products"
          className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 hover:shadow-[0_20px_45px_rgba(15,118,110,.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Explore our portfolio
          <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          href="/about"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Discover Hagnous
        </Link>
      </motion.div>

      <motion.div {...reveal(0.32)} className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-2.5 xl:gap-3">
        {assurances.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex min-w-0 flex-col items-center rounded-2xl border border-white/90 bg-white/65 p-2.5 text-center shadow-sm backdrop-blur sm:block sm:p-3.5 sm:text-left xl:p-4">
            <Icon aria-hidden="true" size={20} className="text-teal-700" />
            <p className="mt-2 text-[10px] font-bold leading-tight text-slate-900 sm:mt-3 sm:text-sm">{title}</p>
            <p className="mt-1 hidden text-xs text-slate-500 sm:block">{detail}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
