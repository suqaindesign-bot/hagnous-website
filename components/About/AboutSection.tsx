"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Factory,
  FlaskConical,
  Handshake,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const strengths = [
  "WHO GMP Certified Manufacturing",
  "Premium Dermatology & Skincare Portfolio",
  "Research Driven Product Development",
  "Trusted Distribution Network",
];

const stats = [
  {
    value: "20+",
    label: "Years of Excellence",
    icon: Award,
  },
  {
    value: "500+",
    label: "Trusted Partners",
    icon: Users,
  },
  {
    value: "100%",
    label: "Quality Focus",
    icon: BadgeCheck,
  },
];

const pillars = [
  {
    title: "Quality First",
    text: "Every formulation is manufactured under strict quality standards ensuring safety and consistency.",
    icon: ShieldCheck,
    color: "bg-teal-50 text-teal-700 ring-teal-100",
  },
  {
    title: "Research Driven",
    text: "Modern dermatology backed by innovative formulations and scientific excellence.",
    icon: Microscope,
    color: "bg-cyan-50 text-cyan-700 ring-cyan-100",
  },
  {
    title: "Trusted Manufacturing",
    text: "Certified production practices with continuous quality monitoring and reliability.",
    icon: FlaskConical,
    color: "bg-orange-50 text-orange-600 ring-orange-100",
  },
];

export default function AboutSection() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* ================================= */}
      {/* HERO ABOUT */}
      {/* ================================= */}

      <section className="relative isolate overflow-hidden px-6 py-20 lg:px-10 lg:py-10">

        {/* Background */}

        <div className="absolute inset-0 -z-30 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_55%,#edfdfb_100%)]" />

        <div
          className="absolute inset-0 -z-20 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#0f172a 1px,transparent 1px),linear-gradient(to bottom,#0f172a 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Premium Glow */}

        <div className="absolute -left-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-teal-200/20 blur-[170px]" />

        <div className="absolute right-[-180px] top-20 -z-10 h-[520px] w-[520px] rounded-full bg-cyan-200/20 blur-[170px]" />

        <div className="absolute bottom-[-220px] left-1/2 -z-10 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-orange-100/20 blur-[170px]" />

        <div className="mx-auto max-w-[1320px]">

          <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
                      {/* ================================= */}
            {/* LEFT CONTENT */}
            {/* ================================= */}

            <div>

              {/* Badge */}

              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/90 px-5 py-2.5 text-sm font-semibold text-teal-700 shadow-sm backdrop-blur-xl">

                <Sparkles
                  size={16}
                  className="text-teal-600"
                />

                About Hagnous Bioceutical

              </div>

              {/* Heading */}

              <h1 className="mt-8 max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 lg:text-6xl">

                Advancing

                <br />

                <span className="bg-gradient-to-r from-teal-700 via-cyan-500 to-sky-500 bg-clip-text text-transparent">

                  Dermatology

                </span>

                <br />

                & Healthcare

              </h1>

              {/* Description */}

              <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-600">

                Hagnous Bioceutical is committed to delivering premium
                dermatology, skincare and pharmaceutical products through
                innovation, scientific excellence and uncompromising
                manufacturing quality.

                We partner with healthcare professionals and 
                to build a healthier tomorrow.

              </p>

              {/* CTA Buttons */}

              <div className="mt-12 flex flex-wrap gap-5">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-8 py-4 font-bold text-white shadow-[0_18px_40px_rgba(13,148,136,.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_55px_rgba(13,148,136,.40)]"
                >

                  Contact Us

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </Link>

                <Link
                  href="/products"
                  className="group inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-8 py-4 font-bold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-600 hover:text-teal-700 hover:shadow-lg"
                >

                  View Products

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </Link>

              </div>

              {/* Strength Cards */}

              <div className="mt-14 grid gap-4 sm:grid-cols-2">

                {strengths.map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/80 p-5 shadow-md backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-teal-600"
                    />

                    <span className="text-sm font-semibold leading-6 text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* ================================= */}
            {/* RIGHT CONTENT STARTS */}
            {/* ================================= */}

            <div className="relative">
                            {/* Premium Background Glow */}

              <div className="absolute left-12 top-8 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-orange-100/20 blur-[140px]" />

              <div className="absolute right-6 bottom-8 h-[260px] w-[260px] rounded-full bg-cyan-200/20 blur-[100px]" />

              {/* Main Image Card */}

              <div
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[36px]
                  border
                  border-white/70
                  bg-white/80
                  p-4
                  backdrop-blur-xl
                  shadow-[0_60px_120px_rgba(15,23,42,.18)]
                "
              >

                {/* Glass Reflection */}

                <div className="pointer-events-none absolute inset-0 z-20 rounded-[36px] bg-gradient-to-br from-white/20 via-transparent to-transparent" />

                {/* Premium Image */}

                <div className="relative aspect-[1.15/1] overflow-hidden rounded-[28px] bg-slate-100">

                  <Image
                    src="/about/company.png"
                    alt="Hagnous Bioceutical"
                    fill
                    priority
                    sizes="(min-width:1024px) 56vw,100vw"
                    className="
                      object-cover
                      transition-all
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  {/* Dark Overlay */}

                  <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/45 via-slate-950/10 to-transparent" />

                </div>

                {/* Premium Inner Border */}

                <div className="pointer-events-none absolute inset-4 rounded-[30px] border border-white/50" />

                {/* Decorative Sparkles */}

                <div className="absolute left-10 top-12 h-3 w-3 rounded-full bg-white shadow-xl" />

                <div className="absolute right-20 top-16 h-2 w-2 rounded-full bg-cyan-300" />

                <div className="absolute bottom-16 left-16 h-4 w-4 rounded-full bg-teal-200" />

              </div>

              {/* Experience Card */}

              <div
                className="
                  absolute
                  bottom-8
                  left-8
                  z-30
                  rounded-3xl
                  border
                  border-white/70
                  bg-white/95
                  px-7
                  py-6
                  shadow-[0_25px_60px_rgba(15,23,42,.18)]
                  backdrop-blur-xl
                "
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">

                    <HeartPulse
                      size={24}
                      className="text-teal-700"
                    />

                  </div>

                  <div>

                    <p className="text-5xl font-black leading-none text-slate-950">

                      20+

                    </p>

                    <p className="mt-2 text-sm font-semibold text-slate-600">

                      Years of Excellence

                    </p>

                  </div>

                </div>

              </div>

              {/* WHO GMP Floating Card */}

              <div
                className="
                  absolute
                  right-8
                  top-8
                  z-30
                  hidden
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/70
                  bg-white/90
                  px-5
                  py-4
                  shadow-xl
                  backdrop-blur-xl
                  sm:flex
                "
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100">

                  <Factory
                    size={22}
                    className="text-orange-600"
                  />

                </div>

                <div>

                  <p className="font-bold text-slate-900">

                    WHO GMP

                  </p>

                  <p className="text-xs text-slate-500">

                    Certified Manufacturing

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ================================= */}
          {/* STATS SECTION START */}
          {/* ================================= */}

          <div className="mt-20 grid gap-5 md:grid-cols-3">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (
                                <div
                  key={stat.label}
                  className="
                    rounded-[30px]
                    border
                    border-white/70
                    bg-white/80
                    p-7
                    shadow-lg
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-2xl
                  "
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <h3 className="text-5xl font-black tracking-tight text-slate-950">

                        {stat.value}

                      </h3>

                      <p className="mt-2 font-semibold text-slate-600">

                        {stat.label}

                      </p>

                    </div>

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 ring-1 ring-teal-100">

                      <Icon
                        size={28}
                        className="text-teal-700"
                      />

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* OUR FOUNDATION */}
      {/* ================================= */}

      <section className="bg-white px-6 py-24 lg:px-8">

        <div className="mx-auto max-w-[1320px]">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-sm font-bold text-slate-700">

                <Target
                  size={16}
                  className="text-teal-700"
                />

                Our Foundation

              </div>

              <h2 className="mt-6 max-w-xl text-4xl font-black leading-tight text-slate-950">

                Built Around

                <span className="bg-gradient-to-r from-teal-700 via-cyan-600 to-sky-500 bg-clip-text text-transparent">

                  {" "}Innovation

                </span>

                <br />

                Trust & Quality

              </h2>

            </div>

            <p className="max-w-3xl text-lg leading-9 text-slate-600 lg:ml-auto">

              Our commitment to dermatology excellence is driven by
              innovation, scientific research and strong partnerships.
              Every product is developed with a focus on quality,
              safety and long-term trust.

            </p>

          </div>

          {/* Feature Cards */}

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {pillars.map((pillar) => {

              const Icon = pillar.icon;

              return (

                <article
                  key={pillar.title}
                  className="
                    group
                    rounded-[30px]
                    border
                    border-slate-200
                    bg-white
                    p-8
                    shadow-lg
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:border-teal-200
                    hover:shadow-2xl
                  "
                >

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ${pillar.color}`}
                  >

                    <Icon size={30} />

                  </div>

                  <h3 className="mt-7 text-2xl font-black text-slate-950">

                    {pillar.title}

                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">

                    {pillar.text}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>
            {/* ================================= */}
      {/* CTA SECTION */}
      {/* ================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-24 text-white lg:px-8">

        {/* Background Glow */}

        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-teal-600/10 blur-[150px]" />

        <div className="absolute right-[-100px] bottom-0 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

          {/* Left */}

          <div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur-xl">

              <Building2
                size={30}
                className="text-cyan-300"
              />

            </div>

            <h2 className="mt-8 max-w-xl text-4xl font-black leading-tight">

              Building Trust

              <br />

              Through

              <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">

                {" "}Innovation

              </span>

            </h2>

          </div>

          {/* Right */}

          <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_80px_rgba(0,0,0,.30)] backdrop-blur-xl">

            <p className="text-lg leading-9 text-slate-300">

              We partner with healthcare professionals,
              Contact Us and organizations to deliver
              premium dermatology and skincare solutions
              with uncompromising quality, scientific
              excellence and trusted manufacturing.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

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
                  font-bold
                  text-teal-700
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-cyan-50
                "
              >

                Contact Us  Our Partner

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

              <div
                className="
                  inline-flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-white/10
                  bg-white/5
                  px-7
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-xl
                "
              >

                <Handshake
                  size={20}
                  className="text-cyan-300"
                />

                Partner First Approach

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}