"use client";

import ManufacturingHero from "./ManufacturingHero";
import ManufacturingOverview from "./ManufacturingOverview";
import ManufacturingProcess from "./ManufacturingProcess";
import QualityStandards from "./QualityStandards";
import ManufacturingFacility from "./ManufacturingFacility";
import ManufacturingCTA from "./ManufacturingCTA";

export default function ManufacturingSection() {
  return (
    <>
      <ManufacturingHero />

      <ManufacturingOverview />

      <ManufacturingProcess />

      <QualityStandards />

      <ManufacturingFacility />

      <ManufacturingCTA />
    </>
  );
}
