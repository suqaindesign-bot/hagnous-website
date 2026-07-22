import { notFound } from "next/navigation";
import type { Metadata } from "next";

import HeroTopBar from "@/components/Hero/HeroTopBar";

import ProductDetailHero from "@/components/ProductDetail/ProductDetailHero";
import ProductOverview from "@/components/ProductDetail/ProductOverview";
import ProductComposition from "@/components/ProductDetail/ProductComposition";
import ProductBenefits from "@/components/ProductDetail/ProductBenefits";
import ProductIndications from "@/components/ProductDetail/ProductIndications";
import RelatedProducts from "@/components/ProductDetail/RelatedProducts";
import ProductCTA from "@/components/ProductDetail/ProductCTA";

import { getProductBySlug, getProducts } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Hagnous Bioceutical",
    };
  }

  return {
    title: `${product.name} | Hagnous Bioceutical Pvt. Ltd.`,
    description: product.shortDescription,
    keywords: [
      product.name,
      product.category,
      "Dermatology",
      "Skincare",
      "Hagnous Bioceutical",
    ],
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  return getProducts().map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <ProductDetailHero product={product} />
        <ProductOverview product={product} />
        <ProductComposition product={product} />
        <ProductBenefits product={product} />
        <ProductIndications product={product} />
        <RelatedProducts currentProduct={product} />
        <ProductCTA />
      </main>
    </>
  );
}
