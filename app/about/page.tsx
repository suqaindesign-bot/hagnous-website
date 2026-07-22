import type { Metadata } from "next";
import AboutHero from "@/components/About/AboutHero";
import AboutStats from "@/components/About/AboutStats";
import ContactCTA from "@/components/About/ContactCTA";
import CoreValues from "@/components/About/CoreValues";
import ResearchInnovation from "@/components/About/ResearchInnovation";
import WhoWeAre from "@/components/About/WhoWeAre";
import WhyHagnous from "@/components/About/WhyHagnous";
import HeroTopBar from "@/components/Hero/HeroTopBar";

export const metadata: Metadata = {
  title: "About Hagnous Bioceutical | Science, Quality & Trust",
  description:
    "Learn about Hagnous Bioceutical, our purpose, values, dermatology focus, and commitment to quality-led healthcare partnerships across India.",
};

export default function AboutPage() {
  return (
    <>
      <HeroTopBar />
      <main id="main-content">
        <AboutHero />
        <WhoWeAre />
        <WhyHagnous />
        <ResearchInnovation />
        <AboutStats />
        <CoreValues />
        <ContactCTA />
      </main>
    </>
  );
}
