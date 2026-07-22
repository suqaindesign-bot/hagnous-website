"use client";

import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Droplets,
  Grid3X3,
  Pill,
  ShieldPlus,
  Sparkles,
  SprayCan,
  Stethoscope,
  Waves,
} from "lucide-react";
import { getCategories } from "@/lib/products";

interface ProductCategoriesProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categoryIcons: Record<string, LucideIcon> = {
  all: Grid3X3,
  "acne-care": Stethoscope,
  "skin-brightening": Sparkles,
  moisturizers: Droplets,
  "hair-care": Waves,
  "anti-fungal": ShieldPlus,
  "baby-care": Baby,
  soap: SprayCan,
  cream: Droplets,
  tablets: Pill,
};

export default function ProductCategories({
  selectedCategory,
  onCategoryChange,
}: ProductCategoriesProps) {
  const categories = getCategories();

  const selectCategory = (category: string) => {
    onCategoryChange(category);
    window.requestAnimationFrame(() => {
      document.getElementById("product-collection")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <section id="product-categories" className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Product categories</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Care organised around real needs.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Move directly to the area that matters to you. Each category filters the
            complete collection without taking you away from the page.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-16 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Stethoscope;
            const active = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(category.id)}
                className={`group flex min-h-[150px] touch-manipulation flex-col justify-between rounded-[1.5rem] border p-4 text-left transition duration-300 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:min-h-[165px] sm:p-5 ${
                  active
                    ? "border-teal-800 bg-teal-800 text-white shadow-[0_18px_45px_rgba(15,118,110,.22)]"
                    : "border-slate-200 bg-slate-50/70 text-slate-900 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,23,42,.08)]"
                }`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${active ? "bg-white/15 text-white" : "bg-white text-teal-700 shadow-sm ring-1 ring-slate-200"}`}>
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className={`block text-sm font-extrabold leading-5 sm:text-[15px] ${active ? "text-white" : "text-slate-900"}`}>
                    {category.title}
                  </span>
                  <span className={`mt-1 block text-[10px] font-semibold sm:text-xs ${active ? "text-teal-100" : "text-slate-500"}`}>
                    {category.count} {category.count === 1 ? "product" : "products"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
