import type { Metadata } from "next";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Hagnous Bioceutical Pvt. Ltd.",
  description:
    "Explore the official gallery of Hagnous Bioceutical Pvt. Ltd. showcasing our products, workplace, innovation and commitment to quality.",
};

export default function GalleryPage() {
  return (
    <>
      <HeroTopBar />

      <main id="main-content" className="bg-white">
        <GalleryHero />
        <GalleryGrid />
      </main>
    </>
  );
}