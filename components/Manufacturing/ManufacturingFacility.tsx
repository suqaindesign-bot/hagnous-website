"use client";

import { motion } from "framer-motion";

import {
  Sparkles,
  Factory,
  Cpu,
  ShieldCheck,
  Truck,
} from "lucide-react";

const facilityCards = [
  {
    icon: Factory,
    title: "Advanced Facility",
    description:
      "Modern pharmaceutical infrastructure designed for efficient and controlled manufacturing.",
    color: "bg-teal-50 text-teal-700",
  },
  {
    icon: Cpu,
    title: "Smart Automation",
    description:
      "Technology-driven production processes that improve precision and consistency.",
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: ShieldCheck,
    title: "Controlled Environment",
    description:
      "Strict environmental monitoring and hygiene practices throughout manufacturing.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Truck,
    title: "Efficient Distribution",
    description:
      "Reliable logistics ensuring safe storage and timely product delivery.",
    color: "bg-orange-50 text-orange-600",
  },
];

export default function ManufacturingFacility() {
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

      <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-teal-100/40 blur-[160px]" />

      <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-[160px]" />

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

          Infrastructure Excellence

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

          Advanced Manufacturing

          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">

            {" "}Infrastructure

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

          Our manufacturing ecosystem combines advanced infrastructure,
          intelligent automation and controlled production environments
          to consistently deliver reliable pharmaceutical products.

        </motion.p>

        {/* Facility Layout */}
                {/* Facility Layout */}

        <div className="mt-20">

          {/* Premium Center Card */}

          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
            whileHover={{
              y: -8,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-[36px]
              border
              border-slate-200
              bg-white/90
              p-12
              shadow-[0_30px_80px_rgba(15,23,42,.08)]
            "
          >

            {/* Glow */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-br
                from-teal-50/70
                via-transparent
                to-cyan-50/60
                opacity-0
                transition-opacity
                duration-500
                group-hover:opacity-100
              "
            />

            <div className="relative z-10 text-center">

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.08,
                }}
                transition={{ duration: .3 }}
                className="
                  mx-auto
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-[30px]
                  bg-gradient-to-br
                  from-teal-600
                  to-cyan-600
                  text-white
                  shadow-xl
                "
              >

                <Factory size={46} />

              </motion.div>

              <h3 className="mt-8 text-4xl font-black text-slate-900">

                Built For Precision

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

                Hagnous Bioceutical combines advanced manufacturing
                infrastructure, intelligent production systems and
                stringent quality monitoring to ensure every formulation
                meets the highest pharmaceutical standards.

              </p>

            </div>

          </motion.div>

          {/* Feature Cards */}

          <div className="mt-10 grid gap-8 md:grid-cols-2">

            {facilityCards.map((card, index) => {

              const Icon = card.icon;

              return (

                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 35 }}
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
                    rounded-[30px]
                    border
                    border-slate-200
                    bg-white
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
                      transition={{
                        duration: .3,
                      }}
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

                    <p className="mt-4 leading-8 text-slate-600">

                      {card.description}

                    </p>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
}