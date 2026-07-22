"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, Sparkles } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

export default function AboutHero() {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 22 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#f5faf9] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#f6fbfa_0%,#ffffff_48%,#eaf7f5_100%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom,black,transparent 90%)",
        }}
      />

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:min-h-[620px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 xl:gap-20">
        <div className="relative z-10 min-w-0">
          <motion.div
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3.5 py-2 text-[11px] font-bold tracking-wide text-teal-800 shadow-sm backdrop-blur sm:px-4 sm:text-xs"
          >
            <Sparkles aria-hidden="true" size={14} />
            About Hagnous Bioceutical
          </motion.div>

          <motion.h1
            {...reveal(0.08)}
            className="mt-6 max-w-2xl text-[clamp(2.55rem,10.5vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.055em] text-slate-950 sm:mt-7"
          >
            Science with purpose.
            <span className="mt-2 block bg-gradient-to-r from-teal-800 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Care with integrity.
            </span>
          </motion.h1>

          <motion.p
            {...reveal(0.16)}
            className="mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 xl:text-lg"
          >
            We are a Bengaluru-based healthcare company building a focused
            dermatology and skincare portfolio around quality, responsible
            partnerships, and the needs of modern clinical care.
          </motion.p>

          <motion.div {...reveal(0.24)} className="mt-8 grid gap-3 min-[430px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="/products"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Explore our portfolio
              <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/85 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Talk to our team
            </Link>
          </motion.div>

          <motion.div {...reveal(0.32)} className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <BadgeCheck aria-hidden="true" size={17} className="text-teal-700" />
              Quality-led portfolio
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" size={17} className="text-teal-700" />
              Bengaluru, India
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={canAnimate ? { opacity: 0, x: 28, scale: 0.98 } : false}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative min-w-0 pb-8 sm:pb-10"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_30px_80px_rgba(15,23,42,.16)] sm:rounded-[2.25rem] sm:p-2.5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.35rem] bg-slate-100 sm:rounded-[1.85rem]">
              <Image
                src="/about/office.jpg"
                alt="Reception at the Hagnous Bioceutical office"
                fill
                priority
                sizes="(max-width: 1023px) calc(100vw - 48px), 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 max-w-md font-[family-name:var(--font-plus-jakarta)] text-base font-bold leading-6 text-white sm:bottom-7 sm:left-7 sm:text-xl sm:leading-7">
                Rooted in trust. Built for better healthcare.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white bg-white/95 p-4 shadow-[0_18px_45px_rgba(15,23,42,.14)] backdrop-blur-xl sm:left-6 sm:right-auto sm:min-w-[270px]">
            <div>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-teal-800 sm:text-3xl">20+</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-600">Years of healthcare experience</p>
            </div>
            <span className="h-10 w-px bg-slate-200" />
            <div className="text-right sm:text-left">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">PAN</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-600">India presence</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
