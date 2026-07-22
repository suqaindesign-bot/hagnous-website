"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";

const assurances = [
  { icon: ShieldCheck, label: "Quality first" },
  { icon: BadgeCheck, label: "WHO-GMP" },
  { icon: FlaskConical, label: "Science led" },
];

export default function HeroMobile() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
      <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3.5 py-2 text-[11px] font-bold tracking-wide text-teal-800 shadow-sm backdrop-blur sm:text-xs">
        <Sparkles aria-hidden="true" size={14} />
        Fostering values through science
      </div>

      <h1 className="mt-6 max-w-[640px] text-[clamp(2.45rem,12vw,4.25rem)] font-extrabold leading-[1] tracking-[-0.055em] text-slate-950">
        Advanced care for
        <span className="mt-1 block bg-gradient-to-r from-teal-800 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
          healthier skin.
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
        Premium dermatology and skincare solutions focused on quality, safety,
        consistency, and lasting trust.
      </p>

      <div className="mt-7 grid gap-3 min-[430px]:grid-cols-2">
        <Link
          href="/products"
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(15,118,110,.24)] transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Explore portfolio
          <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          href="/about"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/85 px-5 py-3 text-sm font-bold text-slate-800 shadow-sm backdrop-blur transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Discover Hagnous
        </Link>
      </div>

      <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_24px_60px_rgba(15,23,42,.14)] sm:rounded-[2.25rem] sm:p-2.5">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[1.35rem] bg-slate-100 sm:rounded-[1.85rem]">
          <Image
            src="/hero/hero-composition.png"
            alt="Hagnous Vitamin C skincare formulation"
            fill
            priority
            sizes="(max-width: 767px) calc(100vw - 48px), 620px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-white/5" />
          <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-6 sm:left-6 sm:right-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-100">Featured innovation</p>
            <p className="mt-1 max-w-sm font-[family-name:var(--font-plus-jakarta)] text-base font-bold sm:text-xl">
              Precision skincare, thoughtfully formulated.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {assurances.map(({ icon: Icon, label }) => (
          <div key={label} className="flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-white/90 bg-white/70 px-2 py-3 text-center shadow-sm backdrop-blur sm:flex-row sm:justify-center sm:px-3">
            <Icon aria-hidden="true" size={18} className="shrink-0 text-teal-700" />
            <span className="text-[10px] font-bold leading-tight text-slate-700 sm:text-xs">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
