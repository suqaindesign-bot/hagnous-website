"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  {
    src: "/gallery/gallery-1.jpg",
    alt: "Healthcare Exhibition",
  },
  {
    src: "/gallery/gallery-2.jpg",
    alt: "Professional Networking",
  },
  {
    src: "/gallery/gallery-3.jpg",
    alt: "Industry Conference",
  },
];

export default function GalleryHeroCollage() {
  return (
    <div className="relative flex items-center justify-center">

      {/* Glow Effects */}

      <div className="absolute -left-12 top-10 h-48 w-48 rounded-full bg-cyan-200/30 blur-3xl" />

      <div className="absolute -right-8 bottom-8 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />

      {/* Main Layout */}

      <div className="grid w-full max-w-xl grid-cols-2 gap-5">
                {/* Large Image */}

        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="col-span-2 overflow-hidden rounded-[30px] shadow-2xl"
        >
          <div className="relative h-[260px]">

            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              className="object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </motion.div>
                {/* Left */}

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="overflow-hidden rounded-[24px] shadow-xl"
        >
          <div className="relative h-[220px]">

            <Image
              src={images[1].src}
              alt={images[1].alt}
              fill
              className="object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: 0.5,
          }}
          className="overflow-hidden rounded-[24px] shadow-xl"
        >
          <div className="relative h-[220px]">

            <Image
              src={images[2].src}
              alt={images[2].alt}
              fill
              className="object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </motion.div>
              </div>

      {/* Floating Card */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.8,
        }}
        className="
          absolute
          -bottom-8
          left-6
          rounded-2xl
          border
          border-white/40
          bg-white/90
          px-5
          py-4
          shadow-xl
          backdrop-blur-xl
        "
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
          Featured Moments
        </p>

        <h3 className="mt-1 text-lg font-bold text-slate-900">
          Building Trust Through Every Milestone
        </h3>
      </motion.div>

    </div>
  );
}