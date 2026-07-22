import { Eye, HeartHandshake, Target } from "lucide-react";

const commitments = [
  {
    icon: Target,
    label: "Our mission",
    title: "Make dependable care easier to access.",
    text: "We build relevant dermatology and healthcare solutions through focused products, responsible processes, and strong practitioner partnerships.",
  },
  {
    icon: Eye,
    label: "Our vision",
    title: "Grow as a trusted name in modern healthcare.",
    text: "We aim to create lasting value for healthcare professionals, partners, and patients across India without compromising integrity or quality.",
  },
];

export default function WhoWeAre() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100">
              <HeartHandshake aria-hidden="true" size={23} />
            </span>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Who we are</p>
            <h2 className="mt-4 max-w-lg text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950">
              A focused company with a long-term view.
            </h2>
          </div>

          <div className="lg:pt-16">
            <p className="text-lg leading-9 text-slate-700 sm:text-xl sm:leading-9">
              Hagnous Bioceutical was built on a simple belief: healthcare earns
              trust through consistency. That belief shapes how we choose products,
              work with partners, and support the professionals who use our portfolio.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Our dermatology and skincare focus gives us the clarity to listen
              closely, respond thoughtfully, and keep improving as care needs evolve.
            </p>
          </div>
        </div>

        <div className="mt-12 grid border-y border-slate-200 md:grid-cols-2 lg:mt-16">
          {commitments.map(({ icon: Icon, label, title, text }, index) => (
            <article
              key={label}
              className={`py-8 md:py-10 ${index === 0 ? "border-b border-slate-200 md:border-b-0 md:border-r md:pr-10" : "md:pl-10"}`}
            >
              <div className="flex items-center gap-3">
                <Icon aria-hidden="true" size={19} className="text-teal-700" />
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">{label}</p>
              </div>
              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
