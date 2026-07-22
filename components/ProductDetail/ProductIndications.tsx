"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldPlus, Stethoscope } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { Product } from "@/data/products";

interface ProductIndicationsProps {
  product: Product;
}

const fallbackIndications = [
  "Dermatologist recommended",
  "Daily skincare support",
  "Healthy skin maintenance",
  "Professional healthcare use",
  "Safe and effective formulation",
  "Advanced skin protection",
];

export default function ProductIndications({ product }: ProductIndicationsProps) {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  const indications = product.indications?.length
    ? product.indications
    : fallbackIndications;

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <motion.div {...reveal(0)} className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Recommended uses</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Clinical indications.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {product.name} is formulated to support dermatological care and is
            recommended for use under professional healthcare guidance.
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-5">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {indications.map((item, index) => (
              <article
                key={item}
                className="group flex items-start gap-4 rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,23,42,.08)] sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200">
                  <CheckCircle2 aria-hidden="true" size={19} />
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-extrabold tracking-[0.16em] text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 text-base font-extrabold leading-snug tracking-tight text-slate-950 sm:text-lg">
                    {item}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,.06)] sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Stethoscope aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">Professional guidance</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                For the best clinical outcome, use this product as advised by
                qualified healthcare professionals or dermatologists.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-teal-900 p-6 text-white shadow-[0_18px_45px_rgba(15,118,110,.22)] sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-teal-100">
                <ShieldPlus aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-5 text-lg font-extrabold tracking-tight sm:text-xl">Clinical standards</h3>
              <div className="mt-4 space-y-3">
                {["Dermatologist recommended", "WHO GMP certified", "Quality controlled", "Safe clinical practice"].map((item) => (
                  <p key={item} className="flex items-center gap-3 text-sm font-semibold text-teal-50/90">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
