"use client";

import { motion } from "framer-motion";

import {
  Sparkles,
  ShieldCheck,
  BadgeCheck,
  Microscope,
  ClipboardCheck,
} from "lucide-react";

const qualityCards = [
  {
    icon: ShieldCheck,
    title: "WHO GMP Certified",
    description:
      "Manufacturing processes follow globally recognized WHO GMP quality standards for safety and consistency.",
    color: "bg-teal-50 text-teal-700",
    span: "lg:col-span-5",
  },
  {
    icon: BadgeCheck,
    title: "Quality Control",
    description:
      "Every production batch undergoes comprehensive inspection before approval.",
    color: "bg-cyan-50 text-cyan-700",
    span: "lg:col-span-7",
  },
  {
    icon: Microscope,
    title: "Laboratory Testing",
    description:
      "Products are scientifically tested to verify stability, safety and performance before release.",
    color: "bg-emerald-50 text-emerald-700",
    span: "lg:col-span-6",
  },
  {
    icon: ClipboardCheck,
    title: "Regulatory Compliance",
    description:
      "Strict documentation and compliance procedures ensure manufacturing excellence.",
    color: "bg-orange-50 text-orange-600",
    span: "lg:col-span-6",
  },
];

export default function QualityStandards() {
  return (
    <section className="relative overflow-hidden bg-white py-28">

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

      <div className="absolute left-[-180px] top-10 h-[420px] w-[420px] rounded-full bg-teal-100/40 blur-[150px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Badge */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 shadow-lg"
        >

          <Sparkles size={18} />

          Quality Standards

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

          Quality Without

          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">

            {" "}Compromise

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

          Quality is embedded into every stage of our manufacturing
          process through rigorous standards, scientific validation
          and continuous monitoring.

        </motion.p>

        {/* Bento Grid */}
                {/* Bento Grid */}

        <div className="mt-20 grid gap-8 lg:grid-cols-12">

          {qualityCards.map((card, index) => {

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
                className={`
                  group
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-slate-200
                  bg-white/90
                  p-8
                  shadow-lg
                  transition-all
                  duration-500
                  hover:border-teal-200
                  hover:shadow-[0_25px_70px_rgba(15,23,42,.08)]
                  ${card.span}
                `}
              >

                {/* Hover Glow */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-br
                    from-teal-50/60
                    via-transparent
                    to-cyan-50/60
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="relative z-10">

                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.08,
                    }}
                    transition={{ duration: .3 }}
                    className={`
                      flex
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

                  <p className="mt-4 text-[16px] leading-8 text-slate-600">

                    {card.description}

                  </p>

                </div>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom Trust Banner */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
            delay: .25,
          }}
          className="
            mt-24
            overflow-hidden
            rounded-[36px]
            border
            border-slate-200
            bg-gradient-to-r
            from-teal-700
            via-teal-600
            to-cyan-600
            p-10
            text-white
            shadow-[0_30px_80px_rgba(13,148,136,.25)]
          "
        >

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <h3 className="text-4xl font-black leading-tight">

                Trusted Quality.
                <br />
                Proven Standards.

              </h3>

              <p className="mt-6 max-w-xl text-[17px] leading-8 text-teal-50">

                Every Hagnous product is manufactured with a commitment
                to quality, safety and compliance, ensuring confidence
                for healthcare professionals, distributors and patients.

              </p>

            </div>

            <div className="grid grid-cols-3 gap-6 text-center">

              <div>

                <h4 className="text-5xl font-black">
                  WHO
                </h4>

                <p className="mt-2 text-sm text-teal-100">
                  GMP Standards
                </p>

              </div>

              <div>

                <h4 className="text-5xl font-black">
                  100%
                </h4>

                <p className="mt-2 text-sm text-teal-100">
                  Quality Focus
                </p>

              </div>

              <div>

                <h4 className="text-5xl font-black">
                  24/7
                </h4>

                <p className="mt-2 text-sm text-teal-100">
                  Process Monitoring
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
