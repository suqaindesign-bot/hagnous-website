"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

export default function HeroRight() {
  const canAnimate = useSafeMotion();

  return (
    <motion.div
      initial={canAnimate ? { opacity: 0, x: 30, scale: 0.98 } : false}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      className="relative min-w-0"
    >
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-2 shadow-[0_28px_70px_rgba(15,23,42,.14)] sm:rounded-[2.25rem] sm:p-2.5 lg:shadow-[0_35px_90px_rgba(15,23,42,.16)] xl:rounded-[2.75rem] xl:p-3">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[1.35rem] bg-slate-100 sm:rounded-[1.8rem] xl:rounded-[2.25rem]">
          <Image
            src="/hero/herocomposition.png"
            alt="Hagnous Vitamin C skincare formulation"
            fill
            priority
            sizes="(max-width: 1023px) calc(100vw - 48px), (min-width: 1360px) 650px, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-white/5" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5 xl:bottom-7 xl:left-7 xl:right-7">
            <div className="max-w-[70%] text-white">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-100 sm:text-xs sm:tracking-[0.18em]">Featured innovation</p>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold sm:mt-2 sm:text-xl xl:text-2xl">Precision skincare, thoughtfully formulated.</p>
            </div>
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md sm:flex xl:h-14 xl:w-14">
              <Sparkles aria-hidden="true" size={22} />
            </span>
          </div>
        </div>
      </div>

      <motion.div
        animate={canAnimate ? { y: [0, -7, 0] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-14 left-3 max-w-[250px] rounded-2xl border border-white/90 bg-white/95 p-3.5 shadow-[0_20px_50px_rgba(15,23,42,.16)] backdrop-blur-xl sm:-bottom-16 sm:left-5 sm:p-4 lg:-left-5 xl:-left-9"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <CheckCircle2 aria-hidden="true" size={20} />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">Quality you can trust</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Built around rigorous quality and reliable care.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
