"use client";

import { motion } from "framer-motion";

import {
  Sparkles,
  Beaker,
  Microscope,
  Factory,
  ShieldCheck,
  PackageCheck,
  Truck,
} from "lucide-react";

const processSteps = [
  {
    icon: Beaker,
    title: "Raw Material",
    description:
      "Premium pharmaceutical ingredients sourced from trusted suppliers.",
    color: "bg-teal-50 text-teal-700",
  },
  {
    icon: Microscope,
    title: "Research & Testing",
    description:
      "Every formulation is scientifically validated before production.",
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Produced in advanced facilities following WHO GMP standards.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control",
    description:
      "Multiple quality inspections ensure consistency and safety.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: PackageCheck,
    title: "Packaging",
    description:
      "Secure and hygienic packaging to preserve product integrity.",
    color: "bg-violet-50 text-violet-700",
  },
  {
    icon: Truck,
    title: "Distribution",
    description:
      "Reliable nationwide distribution ensuring timely product delivery.",
    color: "bg-sky-50 text-sky-700",
  },
];

export default function ManufacturingProcess() {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background */}

      <div className="absolute inset-0 -z-20 bg-[#fbfdfd]" />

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

      <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-teal-100/40 blur-[150px]" />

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

          <Sparkles size={18} />

          Our Manufacturing Process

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

          From

          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">

            {" "}Research{" "}

          </span>

          To Reliable Healthcare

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

          Every stage of our manufacturing journey is designed to
          deliver pharmaceutical products that meet the highest
          standards of quality, safety and scientific excellence.

        </motion.p>

        {/* Timeline */}
                {/* Timeline */}

        <div className="relative mt-24">

          {/* Desktop Connecting Line */}

          <div className="absolute left-0 right-0 top-[58px] hidden h-[2px] bg-gradient-to-r from-teal-200 via-cyan-200 to-emerald-200 lg:block" />

          <div className="grid gap-8 lg:grid-cols-6">

            {processSteps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="relative text-center"
                >

                  {/* Step Number */}

                  <div
                    className="
                      absolute
                      -top-8
                      left-1/2
                      z-20
                      flex
                      h-8
                      w-8
                      -translate-x-1/2
                      items-center
                      justify-center
                      rounded-full
                      bg-slate-900
                      text-xs
                      font-bold
                      text-white
                      shadow-lg
                    "
                  >

                    {index + 1}

                  </div>

                  {/* Icon Circle */}

                  <div
                    className={`
                      relative
                      z-10
                      mx-auto
                      flex
                      h-[116px]
                      w-[116px]
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-slate-200
                      bg-white
                      shadow-lg
                      transition-all
                      duration-300
                      group-hover:shadow-xl
                    `}
                  >

                    <div
                      className={`
                        flex
                        h-[74px]
                        w-[74px]
                        items-center
                        justify-center
                        rounded-2xl
                        ${step.color}
                      `}
                    >

                      <Icon size={34} />

                    </div>

                  </div>

                  {/* Content */}

                  <div className="mt-8">

                    <h3 className="text-xl font-bold text-slate-900">

                      {step.title}

                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-slate-600">

                      {step.description}

                    </p>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

        {/* Bottom Statement */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
            delay: .25,
          }}
          className="
            mx-auto
            mt-28
            max-w-5xl
            rounded-[36px]
            border
            border-slate-200
            bg-gradient-to-r
            from-white
            via-slate-50
            to-white
            p-10
            text-center
            shadow-[0_20px_60px_rgba(15,23,42,.06)]
          "
        >

          <h3 className="text-3xl font-black text-slate-900">

            Precision At Every Step

          </h3>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-[17px]
              leading-8
              text-slate-600
            "
          >

            From carefully selected raw materials to final
            distribution, every stage of our manufacturing process
            is monitored with scientific precision, ensuring every
            Hagnous product consistently meets the highest standards
            of quality, safety and reliability.

          </p>

        </motion.div>

      </div>

    </section>
  );
}