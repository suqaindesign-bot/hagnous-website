import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import { getCategories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Product Categories | Hagnous Bioceutical",
  description:
    "Browse the Hagnous Bioceutical portfolio by dermatology, skincare, hair care, and wellness category.",
};

export default function CategoriesPage() {
  const categories = getCategories().filter((category) => category.id !== "all");

  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <section className="bg-[#f5faf9] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Product categories</p>
            <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950">
              Find the right area of care.
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              Explore our portfolio by category, from focused dermatology formulations to daily skin, hair, and wellness support.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="group flex min-h-52 flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,.06)] transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_55px_rgba(15,23,42,.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-teal-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-[#f4f8f7] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                    {category.count} {category.count === 1 ? "product" : "products"}
                  </span>
                </div>
                <div className="mt-10">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">{category.title}</h2>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">
                    View category <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
