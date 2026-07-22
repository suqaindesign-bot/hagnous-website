import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const process = [
  {
    number: "01",
    title: "Understand the need",
    text: "We begin with the practical realities of dermatological care, practitioner priorities, and market requirements.",
  },
  {
    number: "02",
    title: "Shape the formulation",
    text: "Product concepts are evaluated for purpose, relevance, usability, and alignment with our quality expectations.",
  },
  {
    number: "03",
    title: "Protect consistency",
    text: "Responsible manufacturing and quality processes help support reliable performance from batch to batch.",
  },
  {
    number: "04",
    title: "Learn and improve",
    text: "Feedback from the field informs how we support, refine, and responsibly grow our portfolio over time.",
  },
];

export default function ResearchInnovation() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom,black,transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[1180px]">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300">Research & innovation</p>
            <h2 className="mt-4 max-w-xl text-[clamp(2.35rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.05em] text-white">
              Innovation is a working habit, not a slogan.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Our process connects scientific thinking with practical care. Each
              stage is designed to keep purpose, quality, and long-term value in view.
            </p>
            <div className="mt-7 space-y-3 text-sm text-slate-300">
              {["Clear therapeutic intent", "Responsible product development", "Feedback-led improvement"].map((item) => (
                <p key={item} className="flex items-center gap-3">
                  <CheckCircle2 aria-hidden="true" size={18} className="shrink-0 text-teal-300" />
                  {item}
                </p>
              ))}
            </div>
            <Link
              href="/products"
              className="group mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Discover our products
              <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="border-t border-white/15 lg:border-l lg:border-t-0 lg:pl-10 xl:pl-14">
            {process.map((item, index) => (
              <article
                key={item.number}
                className={`grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-6 sm:py-7 ${index !== process.length - 1 ? "border-b border-white/10" : ""}`}
              >
                <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-teal-300">{item.number}</span>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400 sm:text-[15px]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
