"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";
import { Product } from "@/data/products";
import { getRelatedProducts } from "@/lib/products";
import ProductCard from "@/components/Products/ProductCard";

interface RelatedProductsProps {
  currentProduct: Product;
}

export default function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  const relatedProducts = getRelatedProducts(currentProduct, 3);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <motion.div {...reveal(0)} className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">You may also like</p>
            <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950">
              Related products
            </h2>
          </div>
          <Link
            href="/products"
            className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            View all products
            <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-14">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
