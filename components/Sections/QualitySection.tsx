import { ArrowUpRight, FlaskConical, Microscope, ShieldCheck } from "lucide-react";
import Link from "next/link";

const principles = [
  {
    icon: Microscope,
    number: "01",
    title: "Science-led thinking",
    text: "Every product decision begins with a clear therapeutic purpose and a considered formulation approach.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Quality at every stage",
    text: "We prioritise dependable processes, consistent standards, and responsible manufacturing partnerships.",
  },
  {
    icon: FlaskConical,
    number: "03",
    title: "Care that keeps evolving",
    text: "Market insight and practitioner feedback help us keep our portfolio relevant to real care needs.",
  },
];

export default function QualitySection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Our approach</p>
            <h2 className="mt-4 max-w-xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950">
              Better care starts with better standards.
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              We bring scientific intent, quality discipline, and human understanding
              together to create a dermatology portfolio healthcare professionals can
              recommend with confidence.
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            >
              Learn how we work
              <ArrowUpRight aria-hidden="true" size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
          {principles.map(({ icon: Icon, number, title, text }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-6 transition duration-500 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-[0_24px_60px_rgba(15,23,42,.09)] sm:p-7 lg:min-h-[310px] lg:p-8"
            >
              <div aria-hidden="true" className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-100/0 blur-2xl transition-colors duration-500 group-hover:bg-teal-100/70" />
              <div className="relative flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200 transition group-hover:ring-teal-200">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-slate-300">{number}</span>
              </div>
              <h3 className="relative mt-10 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{title}</h3>
              <p className="relative mt-4 text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
