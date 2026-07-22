"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
  Phone,
  Users,
} from "lucide-react";

export default function ManufacturingCTA() {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background */}

      <div className="absolute inset-0 -z-20 bg-[#f8fbfb]" />

      {/* Left Glow */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [.45, .7, .45],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-teal-200/40 blur-[150px]"
      />

      {/* Right Glow */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [.45, .7, .45],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-200/40 blur-[160px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            relative
            overflow-hidden
            rounded-[42px]
            bg-gradient-to-br
            from-teal-700
            via-teal-600
            to-cyan-600
            px-10
            py-16
            text-white
            shadow-[0_35px_90px_rgba(13,148,136,.28)]
            lg:px-20
          "
        >

          {/* Glass Glow */}

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.22),transparent_55%)]" />

          <div className="relative z-10">

            {/* Badge */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .7,
                delay: .15,
              }}
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-white/30
                bg-white/10
                px-5
                py-2.5
                text-sm
                font-semibold
                backdrop-blur-xl
              "
            >

              <Sparkles size={18} />

              Let’s Build Better Healthcare Together

            </motion.div>

            {/* Heading */}

            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: .25,
              }}
              className="
                mt-8
                max-w-4xl
                text-5xl
                font-black
                leading-tight
                lg:text-6xl
              "
            >

              Partner With

              <br />

              Hagnous Bioceutical

            </motion.h2>

            {/* Description */}

            <motion.p
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: .4,
              }}
              className="
                mt-8
                max-w-3xl
                text-lg
                leading-9
                text-teal-50
              "
            >

              Whether you’re looking for a trusted manufacturing
              partner, premium dermatology products or nationwide
              distribution opportunities, our team is ready to
              collaborate with you.

            </motion.p>

            {/* Buttons */}
                        {/* Buttons */}

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: .55,
              }}
              className="mt-12 flex flex-wrap gap-5"
            >

              <Link
                href="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-xl
                  bg-white
                  px-8
                  py-4
                  font-semibold
                  text-teal-700
                  shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-2xl
                "
              >

                <Phone size={18} />

                Contact Our Team

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-white/30
                  bg-white/10
                  px-8
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-white
                  hover:text-teal-700
                  hover:shadow-xl
                "
              >

                <Users size={18} />

                Partner With Us

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

            </motion.div>

            {/* Bottom Trust Indicators */}

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: .7,
              }}
              className="
                mt-16
                grid
                gap-8
                border-t
                border-white/20
                pt-10
                text-center
                md:grid-cols-3
              "
            >

              <div>

                <h3 className="text-3xl font-black">
                  WHO GMP
                </h3>

                <p className="mt-2 text-sm text-teal-100">
                  Certified Manufacturing
                </p>

              </div>

              <div>

                <h3 className="text-3xl font-black">
                  20+
                </h3>

                <p className="mt-2 text-sm text-teal-100">
                  Years of Excellence
                </p>

              </div>

              <div>

                <h3 className="text-3xl font-black">
                  PAN India
                </h3>

                <p className="mt-2 text-sm text-teal-100">
                  Distribution Network
                </p>

              </div>

            </motion.div>

          </div>

          {/* Floating Decorative Elements */}

          <motion.div
            animate={{
              y: [0, -18, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              right-16
              top-16
              h-5
              w-5
              rounded-full
              bg-white/30
            "
          />

          <motion.div
            animate={{
              y: [0, 18, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              bottom-20
              right-32
              h-4
              w-4
              rounded-full
              bg-white/20
            "
          />

          <motion.div
            animate={{
              x: [0, 14, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              left-20
              bottom-24
              h-6
              w-6
              rounded-full
              border
              border-white/30
            "
          />

        </motion.div>

      </div>

    </section>
  );
}
