"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Factory,
  BadgeCheck,
} from "lucide-react";

export default function ManufacturingHeroLeft() {
  return (
    <div className="flex h-full flex-col justify-center">

      {/* Premium Badge */}

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        className="
          mb-6
          inline-flex
          w-fit
          items-center
          gap-2
          rounded-full
          border
          border-teal-100
          bg-white/80
          px-5
          py-2.5
          text-sm
          font-semibold
          text-teal-700
          shadow-lg
          backdrop-blur-xl
        "
      >

        <Sparkles
          size={18}
          className="text-teal-600"
        />

        World Class Manufacturing Standards

      </motion.div>

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: .8,
          delay: .15,
        }}
        className="
          max-w-[650px]
          text-[68px]
          font-black
          leading-[1.05]
          tracking-[-0.04em]
          text-slate-900
        "
      >

        Excellence In

        <br />

        <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">

          Pharmaceutical

        </span>

        <br />

        Manufacturing

      </motion.h1>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: .8,
          delay: .3,
        }}
        className="
          mt-7
          max-w-[620px]
          text-[18px]
          leading-8
          text-slate-600
        "
      >

        Every formulation at Hagnous Bioceutical is developed
        through advanced manufacturing practices, rigorous quality
        control and scientific precision to ensure consistent,
        safe and reliable healthcare solutions.

      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: .8,
          delay: .45,
        }}
        className="mt-10 flex flex-wrap gap-5"
      >

        <Link
          href="/contact"
          className="
            group
            inline-flex
            items-center
            gap-3
            rounded-xl
            bg-gradient-to-r
            from-teal-700
            via-teal-600
            to-emerald-600
            px-8
            py-4
            font-semibold
            text-white
            shadow-xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-2xl
          "
        >

          Contact Our Team

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />

        </Link>

        <Link
          href="/products"
          className="
            group
            inline-flex
            items-center
            gap-3
            rounded-xl
            border
            border-teal-200
            bg-white/80
            px-8
            py-4
            font-semibold
            text-teal-700
            shadow-lg
            backdrop-blur-xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-teal-600
            hover:bg-teal-700
            hover:text-white
          "
        >

          Explore Products

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />

        </Link>

      </motion.div>

      {/* Features */}
            {/* Features */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.6,
        }}
        className="mt-12 grid grid-cols-3 gap-6"
      >

        {/* Feature 1 */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.7,
          }}
          whileHover={{
            y: -6,
          }}
          className="
            flex
            items-start
            gap-4
            rounded-2xl
            p-4
            transition-all
            duration-300
            hover:bg-white/70
            hover:shadow-lg
          "
        >

          <div className="rounded-xl bg-teal-50 p-3">

            <ShieldCheck
              size={24}
              className="text-teal-700"
            />

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              WHO GMP
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              Certified Standards
            </p>

          </div>

        </motion.div>

        {/* Feature 2 */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.85,
          }}
          whileHover={{
            y: -6,
          }}
          className="
            flex
            items-start
            gap-4
            rounded-2xl
            p-4
            transition-all
            duration-300
            hover:bg-white/70
            hover:shadow-lg
          "
        >

          <div className="rounded-xl bg-cyan-50 p-3">

            <Factory
              size={24}
              className="text-cyan-700"
            />

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              Modern Facility
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              Advanced Infrastructure
            </p>

          </div>

        </motion.div>

        {/* Feature 3 */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 1,
          }}
          whileHover={{
            y: -6,
          }}
          className="
            flex
            items-start
            gap-4
            rounded-2xl
            p-4
            transition-all
            duration-300
            hover:bg-white/70
            hover:shadow-lg
          "
        >

          <div className="rounded-xl bg-emerald-50 p-3">

            <BadgeCheck
              size={24}
              className="text-emerald-700"
            />

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              Quality Assured
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              Tested Before Delivery
            </p>

          </div>

        </motion.div>

      </motion.div>

    </div>
  );
}
