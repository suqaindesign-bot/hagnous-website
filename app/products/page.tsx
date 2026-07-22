import type { Metadata } from "next";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import ProductExplorer from "@/components/Products/ProductExplorer";
import ProductHero from "@/components/Products/ProductHero";

export const metadata: Metadata = {
  title: "Products | Hagnous Bioceutical Dermatology & Skincare",
  description:
    "Explore Hagnous Bioceutical products across dermatology, skincare, hair care, moisturizers, anti-fungal care, baby care, and healthcare categories.",
};

export default function ProductsPage() {
  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <ProductHero />
        <ProductExplorer />
      </main>
    </>
  );
}
