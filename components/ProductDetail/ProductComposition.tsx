"use client";

import { motion } from "framer-motion";
import { Beaker, FlaskConical, ShieldCheck } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { Product } from "@/data/products";

interface ProductCompositionProps {
  product: Product;
}

export default function ProductComposition({ product }: ProductCompositionProps) {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  const compositions = product.composition
    ? product.composition.split(/\s*(?:,|&)\s*/).filter(Boolean)
    : [];

  return (
    <section className="bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <motion.div {...reveal(0)} className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Active composition</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Scientifically selected ingredients.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Every formulation is developed using carefully selected ingredients
            to ensure effectiveness, safety, and consistent dermatological
            quality.
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-5">
          <div>
            {compositions.length > 0 ? (
              <div className="grid gap-4">
                {compositions.map((item, index) => (
                  <article
                    key={item}
                    className="group flex items-start gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_14px_38px_rgba(15,23,42,.06)] transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_22px_55px_rgba(15,23,42,.1)] sm:gap-5 sm:p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-800 font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white sm:h-12 sm:w-12">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-teal-700">
                        <Beaker aria-hidden="true" size={13} />
                        Active ingredient
                      </p>
                      <h3 className="mt-2 text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">{item}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Selected and tested to deliver consistent dermatological
                        performance with dependable quality.
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-5 py-14 text-center sm:py-16">
                <FlaskConical aria-hidden="true" size={30} className="mx-auto text-teal-700" />
                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">Composition information</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                  Detailed composition information will be available soon.
                  Please contact our team for complete product specifications.
                </p>
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,.06)] sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ShieldCheck aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">Quality assurance</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Every formulation is manufactured under strict quality control
                in a WHO GMP certified facility.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-teal-900 p-6 text-white shadow-[0_18px_45px_rgba(15,118,110,.22)] sm:p-7">
              <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">Product standards</h3>
              <div className="mt-5 space-y-3">
                {["WHO GMP certified", "Dermatologically tested", "Quality assured", "Premium formulation"].map((item) => (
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
