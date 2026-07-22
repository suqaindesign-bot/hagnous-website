import { BadgeCheck, FlaskConical, Handshake, RefreshCw } from "lucide-react";

const differentiators = [
  {
    icon: FlaskConical,
    number: "01",
    title: "Focused expertise",
    text: "A clear dermatology and skincare focus helps us build a portfolio around real, relevant care needs.",
    className: "md:col-span-2 lg:col-span-7",
  },
  {
    icon: BadgeCheck,
    number: "02",
    title: "Quality discipline",
    text: "We work with responsible manufacturing partners and prioritise dependable standards throughout the product journey.",
    className: "lg:col-span-5",
  },
  {
    icon: Handshake,
    number: "03",
    title: "Partner-first thinking",
    text: "Long-term relationships are built through clear communication, consistent support, and shared accountability.",
    className: "lg:col-span-5",
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Continuous improvement",
    text: "Practitioner feedback and market understanding help us refine our portfolio and respond to evolving expectations.",
    className: "md:col-span-2 lg:col-span-7",
  },
];

export default function WhyHagnous() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Why Hagnous</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950">
              Thoughtful by design. Reliable by practice.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Our strength is not one claim or one product. It is a way of working
            that connects scientific intent, commercial responsibility, and care
            for the people behind every partnership.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {differentiators.map(({ icon: Icon, number, title, text, className }) => (
            <article
              key={title}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 transition duration-500 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_60px_rgba(15,23,42,.09)] sm:p-7 lg:min-h-[280px] lg:p-8 ${className}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-slate-300">{number}</span>
              </div>
              <h3 className="mt-10 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
