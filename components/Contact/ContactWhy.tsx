import {
  FlaskConical,
  Handshake,
  Headset,
  ShieldCheck,
  Timer,
  Truck,
} from "lucide-react";

const reasons = [
  {
    icon: Timer,
    number: "01",
    title: "Fast response",
    text: "Every enquiry is acknowledged within one business day, with clear next steps — not a ticket number.",
    className: "md:col-span-2 lg:col-span-7",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Trusted support",
    text: "Quality-led processes and dependable follow-through back every conversation we start.",
    className: "lg:col-span-5",
  },
  {
    icon: FlaskConical,
    number: "03",
    title: "Expert guidance",
    text: "Talk to people who understand dermatology portfolios, formulations, and market realities.",
    className: "lg:col-span-5",
  },
  {
    icon: Handshake,
    number: "04",
    title: "Business partnership",
    text: "From first call to long-term collaboration — distribution, manufacturing, and institutional supply.",
    className: "md:col-span-2 lg:col-span-7",
  },
  {
    icon: Truck,
    number: "05",
    title: "PAN-India reach",
    text: "A growing distribution footprint means your market is already on our map.",
    className: "lg:col-span-6",
  },
  {
    icon: Headset,
    number: "06",
    title: "Dedicated contact",
    text: "One consistent point of contact for your account — no re-explaining, no hand-offs.",
    className: "md:col-span-2 lg:col-span-6",
  },
];

export default function ContactWhy() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Why contact Hagnous</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950">
              A conversation worth starting.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Reaching out is the easy part. What follows — responsiveness,
            expertise, and accountability — is what our partners value most.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {reasons.map(({ icon: Icon, number, title, text, className }) => (
            <article
              key={title}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 transition duration-500 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_60px_rgba(15,23,42,.09)] sm:p-7 lg:min-h-[240px] lg:p-8 ${className}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-slate-300">{number}</span>
              </div>
              <h3 className="mt-8 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{title}</h3>
              <p className="mt-3.5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
