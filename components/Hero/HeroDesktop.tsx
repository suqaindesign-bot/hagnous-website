import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

export default function HeroDesktop() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:py-20 xl:px-10 2xl:py-24">
      <div className="grid items-center gap-12 lg:min-h-[620px] lg:grid-cols-[minmax(0,0.92fr)_minmax(440px,1.08fr)] lg:gap-10 xl:gap-16">
        <HeroLeft />
        <HeroRight />
      </div>
    </div>
  );
}
