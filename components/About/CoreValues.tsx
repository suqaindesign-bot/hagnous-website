import { Compass } from "lucide-react";

const values = [
  {
    number: "01",
    title: "Quality",
    text: "We choose consistency over shortcuts and keep dependable standards at the centre of our work.",
  },
  {
    number: "02",
    title: "Integrity",
    text: "We communicate honestly, act responsibly, and remain accountable to partners and patients alike.",
  },
  {
    number: "03",
    title: "Trust",
    text: "We earn relationships through reliable support, transparent decisions, and a long-term perspective.",
  },
  {
    number: "04",
    title: "Curiosity",
    text: "We listen, learn, and keep asking how our products and processes can serve care needs better.",
  },
  {
    number: "05",
    title: "Progress",
    text: "We grow thoughtfully, balancing ambition with responsibility and relevance with discipline.",
  },
];

export default function CoreValues() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-800 shadow-sm ring-1 ring-slate-200">
              <Compass aria-hidden="true" size={23} />
            </span>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Core values</p>
            <h2 className="mt-4 max-w-md text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              The principles behind every decision.
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-slate-600">
              These values keep our choices clear as our portfolio, partnerships,
              and presence continue to grow.
            </p>
          </div>

          <div className="border-t border-slate-300">
            {values.map((value) => (
              <article key={value.number} className="grid grid-cols-[auto_1fr] gap-4 border-b border-slate-300 py-6 sm:gap-7 sm:py-7">
                <span className="pt-1 font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-teal-700">{value.number}</span>
                <div className="grid gap-2 sm:grid-cols-[0.55fr_1.45fr] sm:gap-6">
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{value.title}</h3>
                  <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
