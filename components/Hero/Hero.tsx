import HeroBackground from "./HeroBackground";
import HeroDesktop from "./HeroDesktop";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f7fbfa]">
        <HeroBackground />
        <HeroDesktop />
      </section>
      <HeroStats />
    </>
  );
}
