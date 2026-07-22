import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import ProductCard from "@/components/Products/ProductCard";
import { getCategories, getProducts } from "@/lib/products";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getCategories()
    .filter((category) => category.id !== "all")
    .map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getCategories().find((item) => item.id === categoryId && item.id !== "all");

  if (!category) return { title: "Category not found | Hagnous Bioceutical" };

  return {
    title: `${category.title} Products | Hagnous Bioceutical`,
    description: `Explore ${category.title.toLowerCase()} products from Hagnous Bioceutical.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryId } = await params;
  const category = getCategories().find((item) => item.id === categoryId && item.id !== "all");

  if (!category) notFound();

  const products = getProducts().filter((product) => product.category === categoryId);

  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <section className="bg-[#f5faf9] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
          <div className="mx-auto max-w-[1240px]">
            <Link href="/categories" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
              <ArrowLeft aria-hidden="true" size={17} /> All categories
            </Link>
            <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Product collection</p>
            <h1 className="mt-4 text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950">
              {category.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {category.count} {category.count === 1 ? "product" : "products"} in this Hagnous Bioceutical category.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      </main>
    </>
  );
}
