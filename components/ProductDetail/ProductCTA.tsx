"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Users } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

export default function ProductCTA() {
  const canAnimate = useSafeMotion();

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <motion.div
        initial={canAnimate ? { opacity: 0, y: 28 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-teal-900 px-5 py-14 text-white shadow-[0_30px_80px_rgba(15,118,110,.22)] sm:px-10 sm:py-16 lg:rounded-[2.75rem] lg:px-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to right,black,transparent)",
          }}
        />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
              <Users aria-hidden="true" size={22} />
            </span>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-100">Partner with Hagnous</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-white">
              Bring this product to your market.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-teal-50/85 sm:text-lg">
              Connect with our team to discuss distribution opportunities,
              product requirements, or access to the complete Hagnous
              catalogue across India.
            </p>
          </div>

          <div className="grid gap-3 min-[480px]:grid-cols-2 lg:w-[340px] lg:grid-cols-1">
            <Link
              href="/contact?interest=distribution"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-900 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Become a distributor
              <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+919379907171"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone aria-hidden="true" size={17} /> +91 93799 07171
            </a>
            <a
              href="mailto:hagnous.bio@gmail.com"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[480px]:col-span-2 lg:col-span-1"
            >
              <Mail aria-hidden="true" size={17} /> hagnous.bio@gmail.com
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
