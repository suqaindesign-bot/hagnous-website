"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Clock3, MapPin, Navigation, Phone } from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

const mapsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=12.9717206,77.5341758";

export default function ContactMap() {
  const canAnimate = useSafeMotion();
  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Office location</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Visit us in Bengaluru.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Our corporate office is located in Vijayanagar, Bengaluru. Drop by
            during business hours, or plan your route with one tap.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-6">
          {/* Map card */}
          <motion.div
            {...reveal(0)}
            className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-[0_24px_60px_rgba(15,23,42,.08)] sm:p-2.5"
          >
            <iframe
              title="Hagnous Bioceutical office location map"
              src="https://maps.google.com/maps?q=12.9717206,77.5341758&z=17&output=embed"
              className="h-[320px] w-full rounded-[1.35rem] border-0 sm:h-[420px] lg:h-full lg:min-h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Address card */}
          <motion.div {...reveal(0.08)} className="flex flex-col gap-5">
            <div className="flex-1 rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-6 sm:p-7 lg:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-800 shadow-sm ring-1 ring-slate-200">
                <Building2 aria-hidden="true" size={22} />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                Corporate office
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-500">Hagnous Bioceutical Pvt. Ltd.</p>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin aria-hidden="true" size={18} className="mt-1 shrink-0 text-teal-700" />
                  <p className="text-sm leading-7 text-slate-700 sm:text-[15px]">
                    1st Floor, 15th Main Road,
                    <br />
                    Maruthi HBCS Layout, Vijayanagar,
                    <br />
                    Bengaluru – 560040, Karnataka
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone aria-hidden="true" size={18} className="shrink-0 text-teal-700" />
                  <a href="tel:+919379907171" className="text-sm font-bold text-slate-950 transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:text-[15px]">
                    +91 93799 07171
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock3 aria-hidden="true" size={18} className="shrink-0 text-teal-700" />
                  <p className="text-sm text-slate-700 sm:text-[15px]">
                    Mon – Sat · 9:30 AM – 6:00 PM IST
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-3 min-[430px]:grid-cols-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <Navigation aria-hidden="true" size={16} />
                  Get directions
                </a>
                <a
                  href="tel:+919379907171"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <Phone aria-hidden="true" size={16} />
                  Call ahead
                </a>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_60px_rgba(15,23,42,.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                  <MapPin aria-hidden="true" size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-slate-950">Open in Google Maps</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500">Live traffic and transit options</p>
                </div>
              </div>
              <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-teal-800 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
