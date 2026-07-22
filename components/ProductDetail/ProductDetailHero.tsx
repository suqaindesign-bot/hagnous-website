"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { getProductStats } from "@/lib/products";
import { Product } from "@/data/products";
import ProductVisual from "@/components/Products/ProductVisual";

interface ProductDetailHeroProps {
  product: Product;
}

export default function ProductDetailHero({ product }: ProductDetailHeroProps) {
  const canAnimate = useSafeMotion();
  const productStats = getProductStats();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 22 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });
  const categoryLabel = product.category.replace(/-/g, " ");

  return (
    <section className="relative isolate overflow-hidden bg-[#f5faf9] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#f5faf9_0%,#ffffff_47%,#e8f6f4_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom,black,transparent 88%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1280px]">
        <motion.nav {...reveal(0)} aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold sm:text-sm">
          <Link href="/" className="text-slate-500 transition-colors hover:text-teal-800">Home</Link>
          <ChevronRight aria-hidden="true" size={15} className="text-slate-400" />
          <Link href="/products" className="text-slate-500 transition-colors hover:text-teal-800">Products</Link>
          <ChevronRight aria-hidden="true" size={15} className="text-slate-400" />
          <span aria-current="page" className="text-teal-800">{product.name}</span>
        </motion.nav>

        <div className="mt-8 grid items-center gap-10 sm:mt-10 lg:min-h-[560px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
          <div className="relative z-10 min-w-0">
            <motion.div {...reveal(0.06)} className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3.5 py-2 text-[11px] font-bold capitalize tracking-wide text-teal-800 shadow-sm backdrop-blur sm:px-4 sm:text-xs">
                <Sparkles aria-hidden="true" size={14} />
                {categoryLabel}
              </span>
              {product.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-2 text-[11px] font-bold tracking-wide text-white sm:text-xs">
                  <BadgeCheck aria-hidden="true" size={14} />
                  Featured
                </span>
              )}
            </motion.div>

            <motion.h1 {...reveal(0.12)} className="mt-6 max-w-2xl text-[clamp(2.4rem,9.5vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.05em] text-slate-950">
              {product.name}
            </motion.h1>

            <motion.p {...reveal(0.18)} className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8 xl:text-lg">
              {product.shortDescription}
            </motion.p>

            <motion.div {...reveal(0.24)} className="mt-7 rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Composition</p>
              <p className="mt-2.5 text-sm font-semibold leading-7 text-slate-800 sm:text-base">
                {product.composition || "Composition available on request"}
              </p>
            </motion.div>

            <motion.div {...reveal(0.3)} className="mt-8 grid gap-3 min-[430px]:grid-cols-2 sm:flex sm:flex-wrap">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                Enquire about this product
                <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:hagnous.bio@gmail.com?subject=${encodeURIComponent(`${product.name} - Visual Aid Request`)}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/85 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <FileText aria-hidden="true" size={16} />
                Request visual aid
              </a>
            </motion.div>

            <motion.div {...reveal(0.36)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200/90 pt-5 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" size={16} className="text-teal-700" />WHO GMP certified facility</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck aria-hidden="true" size={16} className="text-teal-700" />Quality batch tested</span>
            </motion.div>
          </div>

          <motion.div
            initial={canAnimate ? { opacity: 0, x: 28, scale: 0.98 } : false}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative min-w-0"
          >
            <div className="relative mx-auto max-w-[560px] overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_32px_85px_rgba(15,23,42,.17)] sm:rounded-[2.25rem] sm:p-2.5">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.35rem] bg-slate-900 sm:rounded-[1.85rem]">
                <ProductVisual product={product} priority sizes="(max-width: 1023px) calc(100vw - 48px), 560px" />
              </div>

              <div className="grid grid-cols-3 gap-2 p-2 sm:gap-2.5 sm:p-2.5">
                {[
                  { value: "WHO", label: "GMP certified" },
                  { value: productStats.totalProducts, label: "Focused products" },
                  { value: "PAN", label: "India presence" },
                ].map((item) => (
                  <div key={item.value} className="rounded-2xl bg-slate-50 px-2 py-4 text-center sm:py-5">
                    <p className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-tight text-teal-800 sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[9px] font-semibold text-slate-500 sm:text-[11px]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
