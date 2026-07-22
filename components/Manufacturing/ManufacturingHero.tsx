"use client";

import HeroTopBar from "../Hero/HeroTopBar";

import ManufacturingHeroBackground from "./ManufacturingHeroBackground";
import ManufacturingHeroLeft from "./ManufacturingHeroLeft";
import ManufacturingHeroRight from "./ManufacturingHeroRight";

export default function ManufacturingHero() {
  return (
    <>
      {/* Global Top Bar & Navbar */}

      <HeroTopBar />

      {/* Hero Section */}

      <section className="relative overflow-hidden bg-[#f8fbfb]">

        <ManufacturingHeroBackground />

        <div className="relative mx-auto max-w-[1600px] px-8 lg:px-12">

          <div className="grid min-h-[700px] items-center lg:grid-cols-2">

            {/* LEFT */}

            <div className="relative z-20">

              <ManufacturingHeroLeft />

            </div>

            {/* RIGHT */}

            <div className="relative flex items-center justify-end">

              <ManufacturingHeroRight />

            </div>

          </div>

        </div>

      </section>
    </>
  );
}