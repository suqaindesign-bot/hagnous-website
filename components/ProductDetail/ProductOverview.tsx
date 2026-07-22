"use client";

import { motion } from "framer-motion";
import { BadgeCheck, CheckCircle2, Package, ShieldCheck } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { Product } from "@/data/products";

interface ProductOverviewProps {
  product: Product;
}

const highlights = [
  "Dermatologist-recommended formulation",
  "Manufactured in a WHO GMP certified facility",
  "Quality tested before every batch",
  "Trusted by healthcare professionals",
];

export default function ProductOverview({ product }: ProductOverviewProps) {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <motion.div {...reveal(0)} className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Product overview</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Designed for professional care.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {product.shortDescription}
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-5">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,.07)] sm:p-8 lg:p-10">
            <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Why choose {product.name}?
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {product.name} is developed using dermatological research and
              carefully selected ingredients to deliver consistent performance
              while maintaining the quality standards healthcare professionals
              rely on.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {highlights.map((item) => (
                <p key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700">
                  <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-teal-700" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200">
                <Package aria-hidden="true" size={20} />
              </span>
              <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Category</p>
              <p className="mt-2 text-lg font-extrabold capitalize tracking-tight text-slate-950">
                {product.category.replace(/-/g, " ")}
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200">
                <BadgeCheck aria-hidden="true" size={20} />
              </span>
              <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Product type</p>
              <p className="mt-2 text-lg font-extrabold capitalize tracking-tight text-slate-950">{product.type}</p>
            </div>

            <div className="rounded-[1.75rem] bg-teal-900 p-6 text-white shadow-[0_18px_45px_rgba(15,118,110,.22)] sm:col-span-2 sm:p-7 lg:col-span-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-teal-100">
                <ShieldCheck aria-hidden="true" size={20} />
              </span>
              <p className="mt-5 text-lg font-extrabold tracking-tight text-white">WHO GMP quality</p>
              <p className="mt-2 text-sm leading-6 text-teal-50/85">
                Manufactured under stringent quality standards with consistent
                batch control.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
