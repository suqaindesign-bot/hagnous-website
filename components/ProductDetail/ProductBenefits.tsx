"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { Product } from "@/data/products";

interface ProductBenefitsProps {
  product: Product;
}

const fallbackBenefits = [
  "Dermatologically tested formula",
  "WHO GMP quality manufacturing",
  "Scientifically developed ingredients",
  "Safe and effective for daily use",
  "Trusted by healthcare professionals",
  "Premium quality assurance",
];

export default function ProductBenefits({ product }: ProductBenefitsProps) {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  const benefits = product.benefits?.length ? product.benefits : fallbackBenefits;

  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom,black,transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[1180px]">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <motion.div {...reveal(0)}>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300">Key benefits</p>
            <h2 className="mt-4 max-w-lg text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.04] tracking-[-0.05em] text-white">
              What {product.name} brings to daily care.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Carefully developed to deliver reliable, effective, and
              dermatologist-trusted results in everyday use.
            </p>
          </motion.div>

          <motion.div {...reveal(0.1)} className="border-t border-white/15 lg:border-l lg:border-t-0 lg:pl-10 xl:pl-14">
            {benefits.map((benefit, index) => (
              <article
                key={benefit}
                className={`grid grid-cols-[auto_1fr] items-start gap-4 py-6 sm:gap-6 sm:py-7 ${
                  index !== benefits.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                  <CheckCircle2 aria-hidden="true" size={20} />
                </span>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-bold text-white sm:text-xl">{benefit}</h3>
                    <span className="text-[9px] font-extrabold tracking-[0.16em] text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-400 sm:text-[15px]">
                    Designed for maximum effectiveness while maintaining high
                    safety and dermatological quality standards.
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
