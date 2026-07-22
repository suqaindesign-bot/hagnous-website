"use client";

import { ArrowUpRight } from "lucide-react";
import { getCategories } from "@/lib/products";

interface RelatedCategoriesProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function RelatedCategories({
  selectedCategory,
  onCategoryChange,
}: RelatedCategoriesProps) {
  const categories = getCategories().filter((category) => category.id !== "all").slice(0, 8);

  const openCategory = (category: string) => {
    onCategoryChange(category);
    window.requestAnimationFrame(() => {
      document.getElementById("product-collection")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <section className="bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Continue exploring</p>
            <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950">
              Related product categories
            </h2>
          </div>
          <button type="button" onClick={() => openCategory("all")} className="inline-flex min-h-11 w-fit items-center text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
            View complete collection
          </button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => openCategory(category.id)}
                className={`group flex min-h-24 touch-manipulation items-center justify-between gap-3 rounded-2xl border p-4 text-left transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${active ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-800 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"}`}
              >
                <span>
                  <span className={`block text-xs font-extrabold leading-5 sm:text-sm ${active ? "text-white" : "text-slate-900"}`}>{category.title}</span>
                  <span className={`mt-1 block text-[10px] font-semibold ${active ? "text-teal-100" : "text-slate-500"}`}>{category.count} products</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={17} className={active ? "text-teal-100" : "text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
