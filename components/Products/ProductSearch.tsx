"use client";

import { Search, X } from "lucide-react";

interface ProductSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const suggestions = ["Acne", "Moisturizer", "Hair Care", "Anti Fungal", "Baby Care"];

export default function ProductSearch({
  searchTerm,
  onSearchChange,
}: ProductSearchProps) {
  return (
    <div className="border-b border-slate-200 pb-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Complete collection</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950">
            Find the right product, faster.
          </h2>
        </div>

        <label className="relative block w-full lg:max-w-md">
          <span className="sr-only">Search products</span>
          <Search aria-hidden="true" size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search name, category, or composition"
            className="h-14 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-12 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
          />
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear product search"
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 touch-manipulation items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              <X aria-hidden="true" size={18} />
            </button>
          )}
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Try</span>
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSearchChange(item)}
            className="min-h-10 touch-manipulation rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
