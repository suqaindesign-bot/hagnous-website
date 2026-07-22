"use client";

import { motion } from "framer-motion";
import { Droplets, FlaskConical, ShieldCheck } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { getProductBySlug } from "@/lib/products";
import ProductVisual from "./ProductVisual";

export default function ProductHeroRight() {
  const canAnimate = useSafeMotion();
  const product = getProductBySlug("hagmoist-lotion");

  if (!product) return null;

  return (
    <motion.div
      initial={canAnimate ? { opacity: 0, x: 28, scale: 0.98 } : false}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      className="relative min-w-0 pb-9"
    >
      <div className="relative mx-auto max-w-[580px] overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_32px_85px_rgba(15,23,42,.17)] sm:rounded-[2.25rem] sm:p-2.5">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.35rem] bg-slate-900 sm:rounded-[1.85rem]">
          <ProductVisual product={product} priority sizes="(max-width: 1023px) calc(100vw - 48px), 580px" />
        </div>
      </div>

      <motion.div animate={canAnimate ? { y: [0, -6, 0] } : undefined} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-2 top-5 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-[0_18px_45px_rgba(15,23,42,.13)] backdrop-blur sm:flex lg:-left-7">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700"><Droplets aria-hidden="true" size={20} /></span>
        <div><p className="text-xs font-bold text-slate-900">Deep hydration</p><p className="mt-0.5 text-[10px] text-slate-500">Moisture-focused care</p></div>
      </motion.div>

      <motion.div animate={canAnimate ? { y: [0, 6, 0] } : undefined} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -right-2 top-[28%] hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-[0_18px_45px_rgba(15,23,42,.13)] backdrop-blur sm:flex lg:-right-7">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><FlaskConical aria-hidden="true" size={20} /></span>
        <div><p className="text-xs font-bold text-slate-900">Focused formula</p><p className="mt-0.5 text-[10px] text-slate-500">Purpose-led design</p></div>
      </motion.div>

      <div className="absolute bottom-0 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,.14)] backdrop-blur sm:left-6 sm:right-auto sm:min-w-[280px]">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><ShieldCheck aria-hidden="true" size={22} /></span>
        <div><p className="text-sm font-bold text-slate-950">Hagmoist Lotion</p><p className="mt-1 text-xs text-slate-500">Everyday barrier-support care</p></div>
      </div>
    </motion.div>
  );
}
