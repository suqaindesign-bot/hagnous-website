"use client";

import { motion } from "framer-motion";

import {
  Sparkles,
  ShieldCheck,
  Factory,
  FlaskConical,
  BadgeCheck,
} from "lucide-react";

const overviewCards = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "Every formulation passes through multiple quality checkpoints to ensure safety, consistency and reliability.",
    color: "bg-teal-50 text-teal-700",
  },
  {
    icon: Factory,
    title: "Modern Infrastructure",
    description:
      "Advanced pharmaceutical manufacturing facilities equipped with precision technology and controlled environments.",
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: FlaskConical,
    title: "Research Driven",
    description:
      "Innovation focused development supported by scientific expertise and continuous formulation improvement.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: BadgeCheck,
    title: "Global Standards",
    description:
      "Manufacturing processes aligned with WHO GMP practices and international quality expectations.",
    color: "bg-orange-50 text-orange-600",
  },
];

export default function ManufacturingOverview() {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background */}

      <div className="absolute inset-0 -z-20 bg-white" />

      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right,#0f172a 1px,transparent 1px),
            linear-gradient(to bottom,#0f172a 1px,transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <div className="absolute left-[-180px] top-0 h-[420px] w-[420px] rounded-full bg-teal-100/40 blur-[150px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Badge */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="
            mx-auto
            mb-6
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-teal-100
            bg-white
            px-5
            py-2.5
            text-sm
            font-semibold
            text-teal-700
            shadow-lg
          "
        >

          <Sparkles
            size={18}
            className="text-teal-600"
          />

          Manufacturing Excellence

        </motion.div>

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
            delay: .15,
          }}
          className="
            mx-auto
            max-w-4xl
            text-center
            text-[58px]
            font-black
            leading-[1.08]
            tracking-[-0.04em]
            text-slate-900
          "
        >

          Excellence Built Into

          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">

            {" "}Every Batch

          </span>

        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
            delay: .3,
          }}
          className="
            mx-auto
            mt-8
            max-w-3xl
            text-center
            text-[18px]
            leading-9
            text-slate-600
          "
        >

          Every product manufactured at Hagnous Bioceutical reflects
          our commitment to scientific precision, uncompromising
          quality standards and continuous innovation, ensuring trusted
          healthcare solutions for professionals and patients alike.

        </motion.p>

        {/* Cards */}
                {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {overviewCards.map((card, index) => {

            const Icon = card.icon;

            return (

              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white/90
                  p-8
                  shadow-lg
                  transition-all
                  duration-500
                  hover:border-teal-200
                  hover:shadow-[0_25px_70px_rgba(15,23,42,.08)]
                "
              >

                {/* Hover Glow */}

                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    bg-gradient-to-br
                    from-teal-50/70
                    via-transparent
                    to-cyan-50/60
                  "
                />

                <div className="relative z-10">

                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: .3,
                    }}
                    className={`
                      inline-flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      ${card.color}
                    `}
                  >

                    <Icon size={30} />

                  </motion.div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-900">

                    {card.title}

                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">

                    {card.description}

                  </p>

                </div>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom Statistics */}

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
            delay: .25,
          }}
          className="
            mt-24
            rounded-[32px]
            border
            border-slate-200
            bg-gradient-to-r
            from-slate-900
            via-slate-800
            to-slate-900
            px-8
            py-10
            text-white
            shadow-[0_30px_80px_rgba(15,23,42,.18)]
          "
        >

          <div className="grid gap-10 text-center md:grid-cols-4">

            <div>

              <h3 className="text-5xl font-black text-teal-400">

                20+

              </h3>

              <p className="mt-3 text-slate-300">

                Years of Manufacturing Excellence

              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black text-cyan-400">

                WHO

              </h3>

              <p className="mt-3 text-slate-300">

                GMP Quality Standards

              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black text-emerald-400">

                100%

              </h3>

              <p className="mt-3 text-slate-300">

                Quality Commitment

              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black text-orange-300">

                R&D

              </h3>

              <p className="mt-3 text-slate-300">

                Innovation Driven Manufacturing

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}