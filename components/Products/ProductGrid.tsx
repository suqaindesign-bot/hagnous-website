"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Package, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/data/products";
import { getProducts } from "@/lib/products";
import { filterProducts, type SortOption } from "@/lib/product-filters";
import ProductCard from "./ProductCard";
import ProductSearch from "./ProductSearch";
import ProductVisual from "./ProductVisual";

interface ProductGridProps {
  searchTerm: string;
  selectedCategory: string;
  onSearchChange: (value: string) => void;
}

const products = getProducts();

export default function ProductGrid({
  searchTerm,
  selectedCategory,
  onSearchChange,
}: ProductGridProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(12);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredProducts = useMemo(
    () => filterProducts({ products, searchTerm, category: selectedCategory, sortBy }),
    [searchTerm, selectedCategory, sortBy],
  );

  useEffect(() => {
    if (!quickViewProduct) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQuickViewProduct(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [quickViewProduct]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const categoryTitle =
    selectedCategory === "all"
      ? "All products"
      : selectedCategory.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());

  return (
    <section id="product-collection" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <ProductSearch searchTerm={searchTerm} onSearchChange={onSearchChange} />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Package aria-hidden="true" size={19} /></span>
            <div>
              <h3 className="text-base font-extrabold text-slate-950">{categoryTitle}</h3>
              <p aria-live="polite" className="mt-0.5 text-xs text-slate-500">{filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}</p>
            </div>
          </div>

          <label className="relative block w-full sm:w-auto">
            <span className="sr-only">Sort products</span>
            <SlidersHorizontal aria-hidden="true" size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white pl-11 pr-11 text-sm font-bold text-slate-700 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100 sm:w-[180px]"
            >
              <option value="featured">Featured</option>
              <option value="a-z">Name: A-Z</option>
              <option value="z-a">Name: Z-A</option>
            </select>
            <ChevronDown aria-hidden="true" size={17} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
          </label>
        </div>

        {visibleProducts.length > 0 ? (
          <>
            <div className="relative z-50 mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
              ))}
            </div>

            {visibleCount < filteredProducts.length && (
            <div className="relative z-50 mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + 9)}
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  Load more products
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-16 text-center sm:py-20">
            <Package aria-hidden="true" size={30} className="mx-auto text-teal-700" />
            <h3 className="mt-5 text-2xl font-extrabold text-slate-950">No matching products</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">Try another search term or return to the complete collection.</p>
            <button type="button" onClick={() => onSearchChange("")} className="mt-6 min-h-11 rounded-full bg-teal-800 px-5 py-2.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
              Clear search
            </button>
          </div>
        )}
      </div>

      {quickViewProduct && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-5">
          <button type="button" aria-label="Close quick view" onClick={() => setQuickViewProduct(null)} className="absolute inset-0 h-full w-full bg-slate-950/55 backdrop-blur-sm" />
          <div role="dialog" aria-modal="true" aria-labelledby="quick-view-title" className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-[1.75rem] bg-white shadow-[0_30px_100px_rgba(0,0,0,.28)] sm:rounded-[2rem]">
            <button ref={closeButtonRef} type="button" aria-label="Close quick view" onClick={() => setQuickViewProduct(null)} className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm backdrop-blur transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700 sm:right-5 sm:top-5">
              <X aria-hidden="true" size={20} />
            </button>
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[300px] md:min-h-[520px]">
                <ProductVisual product={quickViewProduct} sizes="(max-width: 767px) 100vw, 45vw" />
              </div>
              <div className="flex flex-col p-6 sm:p-8 md:p-10">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-teal-700">{quickViewProduct.category.replace(/-/g, " ")}</p>
                <h2 id="quick-view-title" className="mt-3 pr-10 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{quickViewProduct.name}</h2>
                <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">{quickViewProduct.shortDescription}</p>
                <div className="mt-6 space-y-3 border-y border-slate-200 py-6">
                  {quickViewProduct.benefits.slice(0, 4).map((benefit) => (
                    <p key={benefit} className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
                      {benefit}
                    </p>
                  ))}
                </div>
                {quickViewProduct.composition && (
                  <div className="mt-6">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Composition</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{quickViewProduct.composition}</p>
                  </div>
                )}
                <Link href={`/products/${quickViewProduct.slug}`} className="group mt-8 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                  View full details
                  <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
