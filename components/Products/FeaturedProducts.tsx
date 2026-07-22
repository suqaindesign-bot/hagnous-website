import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getFeaturedProducts } from "@/lib/products";
import ProductVisual from "./ProductVisual";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts()
    .sort((a, b) => Number(b.slug === "hagmoist-lotion") - Number(a.slug === "hagmoist-lotion"))
    .slice(0, 3);

  return (
    <section className="bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Featured formulations</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Selected care, presented with clarity.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            A closer look at some of the focused formulations shaping our growing
            dermatology and skincare portfolio.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
          {featured.map((product, index) => (
            <article
              key={product.id}
              className={`group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,.07)] transition duration-500 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_28px_65px_rgba(15,23,42,.11)] ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <div className={index === 0 ? "grid h-full sm:grid-cols-[1.05fr_.95fr] lg:block" : "grid sm:grid-cols-[0.9fr_1.1fr]"}>
                <div className={`relative overflow-hidden ${index === 0 ? "min-h-[300px] lg:aspect-[16/10]" : "min-h-[250px] sm:min-h-[280px]"}`}>
                  <ProductVisual
                    product={product}
                    priority={index === 0}
                    sizes={index === 0 ? "(min-width: 1024px) 610px, 50vw" : "(min-width: 640px) 280px, calc(100vw - 48px)"}
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-teal-800 shadow-sm backdrop-blur">
                    {product.category.replace(/-/g, " ")}
                  </span>
                </div>

                <div className={`flex flex-col p-6 sm:p-7 ${index === 0 ? "lg:p-8" : "justify-center"}`}>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Featured product</p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{product.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{product.shortDescription}</p>
                  <div className="mt-5 space-y-2">
                    {product.benefits.slice(0, 2).map((benefit) => (
                      <p key={benefit} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 aria-hidden="true" size={15} className="shrink-0 text-teal-700" />
                        {benefit}
                      </p>
                    ))}
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    View product
                    <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
