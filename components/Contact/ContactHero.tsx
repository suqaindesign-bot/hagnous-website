"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Headset,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

export default function ContactHero() {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 22 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#f5faf9] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#f5faf9_0%,#ffffff_47%,#e8f6f4_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom,black,transparent 88%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
        {/* Left — copy */}
        <div className="relative z-10 min-w-0">
          <motion.nav {...reveal(0)} aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 sm:text-sm">
            <Link href="/" className="transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-teal-800">Contact</span>
          </motion.nav>

          <motion.div {...reveal(0.06)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3.5 py-2 text-[11px] font-bold tracking-wide text-teal-800 shadow-sm backdrop-blur sm:px-4 sm:text-xs">
            <Sparkles aria-hidden="true" size={14} />
            We respond within one business day
          </motion.div>

          <motion.h1 {...reveal(0.12)} className="mt-6 max-w-3xl text-[clamp(2.55rem,10.5vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.055em] text-slate-950 sm:mt-7">
            Let&apos;s start
            <span className="mt-2 block bg-gradient-to-r from-teal-800 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              a conversation.
            </span>
          </motion.h1>

          <motion.p {...reveal(0.2)} className="mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 xl:text-lg">
            Whether you are exploring our dermatology portfolio, a distribution
            partnership, or a manufacturing collaboration — our team is ready to
            help with clear answers and dependable support.
          </motion.p>

          <motion.div {...reveal(0.28)} className="mt-8 grid gap-3 min-[430px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="#contact-form"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Send an enquiry
              <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+919379907171"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/85 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <Phone aria-hidden="true" size={16} />
              Call the team
            </a>
          </motion.div>

          <motion.div {...reveal(0.36)} className="mt-9 grid grid-cols-3 border-y border-slate-200/90 py-5">
            <div>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">24h</p>
              <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">Response target</p>
            </div>
            <div className="border-l border-slate-200 pl-4 sm:pl-6">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">PAN</p>
              <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">India presence</p>
            </div>
            <div className="border-l border-slate-200 pl-4 sm:pl-6">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Mon–Sat</p>
              <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:text-xs">9:30 AM – 6:00 PM</p>
            </div>
          </motion.div>

          <motion.div {...reveal(0.44)} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BadgeCheck aria-hidden="true" size={16} className="text-teal-700" />
              Quality-led partnerships
            </span>
            <span className="inline-flex items-center gap-2">
              <Headset aria-hidden="true" size={16} className="text-teal-700" />
              Dedicated business support
            </span>
          </motion.div>
        </div>

        {/* Right — contact information card */}
        <motion.div
          initial={canAnimate ? { opacity: 0, x: 28, scale: 0.98 } : false}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative min-w-0"
        >
          <div className="relative mx-auto max-w-[560px] overflow-hidden rounded-[1.75rem] border border-white bg-white p-6 shadow-[0_32px_85px_rgba(15,23,42,.14)] sm:rounded-[2.25rem] sm:p-8 lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage: "linear-gradient(to bottom,black,transparent)",
              }}
            />
            <div className="relative">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Contact information</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                Reach Hagnous directly.
              </h2>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                    <MapPin aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Office address</p>
                    <p className="mt-1.5 text-sm leading-6 text-slate-700 sm:text-[15px] sm:leading-7">
                      1st Floor, 15th Main Road, Maruthi HBCS Layout,
                      Vijayanagar, Bengaluru – 560040
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-slate-100 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                    <Phone aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</p>
                    <a href="tel:+919379907171" className="mt-1.5 block text-sm font-bold text-slate-950 transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:text-[15px]">
                      +91 93799 07171
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-slate-100 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Email</p>
                    <a href="mailto:hagnous.bio@gmail.com" className="mt-1.5 block break-all text-sm font-bold text-slate-950 transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:text-[15px]">
                      hagnous.bio@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-slate-100 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                    <Clock3 aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Business hours</p>
                    <p className="mt-1.5 text-sm font-bold text-slate-950 sm:text-[15px]">Monday – Saturday</p>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">9:30 AM – 6:00 PM IST</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-teal-800 p-5 text-white shadow-[0_18px_45px_rgba(15,118,110,.22)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                    <Headset aria-hidden="true" size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold">Fast response guaranteed</p>
                    <p className="mt-0.5 text-xs leading-5 text-teal-100/90">
                      Every enquiry is answered within one business day.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
