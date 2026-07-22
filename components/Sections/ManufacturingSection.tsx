import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, HeartHandshake } from "lucide-react";

const values = [
  { icon: BadgeCheck, title: "Uncompromising quality", text: "Clear standards guide every partnership and portfolio decision." },
  { icon: HeartHandshake, title: "Relationships that last", text: "We grow by supporting practitioners, partners, and patients responsibly." },
];

export default function ManufacturingSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div aria-hidden="true" className="absolute -left-48 top-10 h-[30rem] w-[30rem] rounded-full bg-teal-500/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="relative min-w-0">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900 shadow-[0_35px_80px_rgba(0,0,0,.35)] sm:rounded-[2.25rem]">
            <Image
              src="/about/office.jpg"
              alt="Hagnous Bioceutical office reception"
              fill
              sizes="(min-width: 1024px) 55vw, calc(100vw - 48px)"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[290px] sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300">
                <Building2 aria-hidden="true" size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Bengaluru, India</p>
                <p className="mt-1 text-xs text-slate-400">Rooted locally. Thinking forward.</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300">Built on trust</p>
          <h2 className="mt-4 max-w-xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-white">
            A healthcare company with a human point of view.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Hagnous Bioceutical combines focused dermatology expertise with a
            partner-first mindset. Our goal is simple: make dependable care more
            accessible through products and relationships built to endure.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                <Icon aria-hidden="true" size={21} className="text-teal-300" />
                <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Our story
            <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
