import Link from "next/link";
import {
  ArrowRight,
  Factory,
  FileText,
  HeartHandshake,
  Landmark,
} from "lucide-react";

const enquiryTracks = [
  {
    icon: HeartHandshake,
    number: "01",
    title: "Distribution partnership",
    text: "Join our growing PAN-India network and bring a focused dermatology portfolio to your market.",
  },
  {
    icon: Factory,
    number: "02",
    title: "Manufacturing collaboration",
    text: "Discuss third-party manufacturing, product development, and quality standards with our team.",
  },
  {
    icon: Landmark,
    number: "03",
    title: "Institutional supply",
    text: "Structured supply programmes for hospitals, clinics, and healthcare organisations.",
  },
];

export default function ContactEnquiry() {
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
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300">Business enquiries</p>
            <h2 className="mt-4 max-w-lg text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.04] tracking-[-0.05em] text-white">
              Built for partners who think long term.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Distributors, manufacturers, and institutions work with Hagnous
              because of clear communication and dependable follow-through. Tell
              us where you want to grow.
            </p>
            <div className="mt-8 grid gap-3 min-[430px]:grid-cols-2 lg:max-w-md">
              <Link
                href="#contact-form"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start an enquiry
                <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="mailto:hagnous.bio@gmail.com?subject=Hagnous%20Business%20Partnership%20Enquiry"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileText aria-hidden="true" size={16} />
                Email proposal
              </a>
            </div>
          </div>

          <div className="border-t border-white/15 lg:border-l lg:border-t-0 lg:pl-10 xl:pl-14">
            {enquiryTracks.map(({ icon: Icon, number, title, text }, index) => (
              <article
                key={title}
                className={`grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-6 sm:py-8 ${index !== enquiryTracks.length - 1 ? "border-b border-white/10" : ""}`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-bold text-white sm:text-xl">{title}</h3>
                    <span className="text-[9px] font-extrabold tracking-[0.16em] text-slate-600">{number}</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-400 sm:text-[15px]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
