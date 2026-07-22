"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, FlaskConical, Sparkles } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { getProductStats } from "@/lib/products";

export default function ProductHeroLeft() {
  const canAnimate = useSafeMotion();
  const stats = getProductStats();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 22 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <div className="relative z-10 min-w-0">
      <motion.div {...reveal(0)} className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3.5 py-2 text-[11px] font-bold tracking-wide text-teal-800 shadow-sm backdrop-blur sm:px-4 sm:text-xs">
        <Sparkles aria-hidden="true" size={14} />
        Dermatology & healthcare portfolio
      </motion.div>

      <motion.h1 {...reveal(0.08)} className="mt-6 max-w-3xl text-[clamp(2.55rem,10.5vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.055em] text-slate-950 sm:mt-7">
        Purpose-built products.
        <span className="mt-2 block bg-gradient-to-r from-teal-800 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
          Care without compromise.
        </span>
      </motion.h1>

      <motion.p {...reveal(0.16)} className="mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 xl:text-lg">
        Explore a focused range of dermatology, skincare, hair care, and
        healthcare formulations developed around quality, relevance, and trust.
      </motion.p>

      <motion.div {...reveal(0.24)} className="mt-8 grid gap-3 min-[430px]:grid-cols-2 sm:flex sm:flex-wrap">
        <Link href="#product-categories" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
          Explore the range
          <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/85 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
          Discuss your needs
        </Link>
      </motion.div>

      <motion.div {...reveal(0.32)} className="mt-9 grid grid-cols-3 border-y border-slate-200/90 py-5">
        <div>
          <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{stats.totalProducts}</p>
          <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">Products</p>
        </div>
        <div className="border-l border-slate-200 pl-4 sm:pl-6">
          <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{stats.totalCategories}</p>
          <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">Care categories</p>
        </div>
        <div className="border-l border-slate-200 pl-4 sm:pl-6">
          <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">PAN</p>
          <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">India presence</p>
        </div>
      </motion.div>

      <motion.div {...reveal(0.4)} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
        <span className="inline-flex items-center gap-2"><BadgeCheck aria-hidden="true" size={16} className="text-teal-700" />Quality-led</span>
        <span className="inline-flex items-center gap-2"><FlaskConical aria-hidden="true" size={16} className="text-teal-700" />Research-informed</span>
      </motion.div>
    </div>
  );
}
