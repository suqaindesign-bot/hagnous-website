import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-teal-900 px-5 py-14 text-center text-white shadow-[0_30px_80px_rgba(15,118,110,.22)] sm:px-10 sm:py-16 lg:rounded-[2.75rem] lg:px-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom,black,transparent)",
          }}
        />
        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100 backdrop-blur">
            <Mail aria-hidden="true" size={22} />
          </span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-100">Work with Hagnous</p>
          <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-white">
            Let&apos;s create meaningful healthcare progress together.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-teal-50/85 sm:text-lg">
            Whether you are a healthcare professional, distributor, or organisation,
            we would be glad to understand your goals and explore the right partnership.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-900 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a conversation
              <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View our portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
