"use client";

import { motion } from "framer-motion";
import useSafeMotion from "@/lib/useSafeMotion";
import Link from "next/link";
import { ArrowRight, ImageIcon } from "lucide-react";

export default function GalleryHero() {
    const canAnimate = useSafeMotion();

const reveal = (delay: number) => ({
  initial: canAnimate ? { opacity: 0, y: 22 } : false,
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.65,
    delay,
    ease: "easeOut" as const,
  },
});

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f7fbfb] via-white to-[#eef8f7]">
      {/* Background Blur */}
      <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" />
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-cyan-100/40 blur-3xl" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center px-6 py-24 text-center lg:py-32">
        {/* Badge */}
       <motion.div
  {...reveal(0)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-5 py-2 text-sm font-semibold text-teal-700 shadow-sm backdrop-blur"
        >
          <ImageIcon size={16} />
          Gallery
        </motion.div>

        {/* Heading */}
       <motion.h1
  {...reveal(0.08)}
          className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Moments That Reflect Our
          <span className="block bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
            Commitment to Quality
          </span>
        </motion.h1>

        {/* Description */}
<motion.p
  {...reveal(0.16)}
          className="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
        >
       Explore moments from exhibitions, industry events, business partnerships and the journey that reflects Hagnous Bioceutical&apos;s commitment to quality, innovation and professional excellence.
        </motion.p>

        {/* Buttons */}
        <motion.div
  {...reveal(0.24)}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="#gallery-grid"
            className="inline-flex items-center justify-center rounded-full bg-teal-600 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-700 hover:shadow-xl"
          >
            Explore Gallery
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-teal-500 hover:text-teal-600"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}