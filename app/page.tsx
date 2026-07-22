import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import CTA from "@/components/Sections/CTA";
import FAQ from "@/components/Sections/FAQ";
import ManufacturingSection from "@/components/Sections/ManufacturingSection";
import QualitySection from "@/components/Sections/QualitySection";

export const metadata: Metadata = {
  title: "Hagnous Bioceutical | Advanced Dermatology & Skincare",
  description:
    "Discover quality-led dermatology, skincare, and healthcare solutions from Hagnous Bioceutical, Bengaluru.",
};

export default function Home() {
  return (
    <>
      <HeroTopBar />
      <main id="main-content">
        <Hero />
        <QualitySection />
        <ManufacturingSection />
        <FAQ />
        <CTA />
      </main>
    </>
  );
}
