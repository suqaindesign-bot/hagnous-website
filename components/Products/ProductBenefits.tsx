import {
  BadgeCheck,
  Factory,
  FlaskConical,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Quality-conscious standards",
    text: "Products are developed with dependable processes and responsible manufacturing partnerships in view.",
  },
  {
    icon: BadgeCheck,
    number: "02",
    title: "Dermatology-focused portfolio",
    text: "A clear care focus helps us stay relevant to practitioners, partners, and evolving patient needs.",
  },
  {
    icon: FlaskConical,
    number: "03",
    title: "Research-informed thinking",
    text: "Scientific intent and practical market understanding guide how concepts become products.",
  },
  {
    icon: Factory,
    number: "04",
    title: "Responsible manufacturing",
    text: "We prioritise consistency, accountability, and established quality practices across the supply journey.",
  },
  {
    icon: HeartHandshake,
    number: "05",
    title: "Partner-led support",
    text: "Clear communication and long-term relationships help our portfolio create value beyond the pack.",
  },
];

export default function ProductBenefits() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom,black,transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[1180px]">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300">Why Hagnous products</p>
            <h2 className="mt-4 max-w-lg text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.04] tracking-[-0.05em] text-white">
              Care built on more than formulation alone.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              The quality of a product is also shaped by the thinking, processes,
              and relationships that support it from concept to market.
            </p>
          </div>

          <div className="border-t border-white/15 lg:border-l lg:border-t-0 lg:pl-10 xl:pl-14">
            {benefits.map(({ icon: Icon, number, title, text }, index) => (
              <article key={title} className={`grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-6 sm:py-7 ${index !== benefits.length - 1 ? "border-b border-white/10" : ""}`}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300"><Icon aria-hidden="true" size={20} /></span>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-bold text-white sm:text-xl">{title}</h3>
                    <span className="text-[9px] font-extrabold tracking-[0.16em] text-slate-600">{number}</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-400 sm:text-[15px]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
