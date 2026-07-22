import ProductHeroBackground from "./ProductHeroBackground";
import ProductHeroLeft from "./ProductHeroLeft";
import ProductHeroRight from "./ProductHeroRight";

export default function ProductHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f5faf9] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:py-24">
      <ProductHeroBackground />
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:min-h-[640px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 xl:gap-20">
        <ProductHeroLeft />
        <ProductHeroRight />
      </div>
    </section>
  );
}
