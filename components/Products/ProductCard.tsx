"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";
import ProductVisual from "./ProductVisual";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_14px_38px_rgba(15,23,42,.06)] transition duration-500 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-[0_26px_60px_rgba(15,23,42,.11)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProductVisual product={product} sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) 50vw, 390px" />
        <div className="absolute left-4 top-4 flex max-w-[calc(100%-32px)] flex-wrap gap-2">
          <span className="rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-teal-800 shadow-sm backdrop-blur">
            {product.category.replace(/-/g, " ")}
          </span>
          {product.newArrival && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
              <Sparkles aria-hidden="true" size={11} /> New
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">{product.type}</p>
            <h3 className="mt-2 text-xl font-extrabold leading-tight tracking-tight text-slate-950 transition-colors group-hover:text-teal-800 sm:text-2xl">
              {product.name}
            </h3>
          </div>
          {product.featured && (
            <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-teal-800">Featured</span>
          )}
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">{product.shortDescription}</p>

        <div className="mt-5 space-y-2">
          {product.benefits.slice(0, 2).map((benefit) => (
            <p key={benefit} className="flex items-start gap-2 text-xs font-semibold leading-5 text-slate-700">
              <CheckCircle2 aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-teal-700" />
              {benefit}
            </p>
          ))}
        </div>

        <div className={`mt-auto grid gap-2 pt-6 ${onQuickView ? "grid-cols-2" : "grid-cols-1"}`}>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-full border border-slate-300 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <Eye aria-hidden="true" size={15} />
              Quick view
            </button>
          )}
          <Link
            href={`/products/${product.slug}`}
            className="group/link inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-teal-800 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Learn more
            <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
