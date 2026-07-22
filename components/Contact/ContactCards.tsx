import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";

interface ContactChannel {
  icon: LucideIcon;
  number: string;
  title: string;
  text: string;
  value: string;
  href?: string;
  external?: boolean;
  cta: string;
}

const channels: ContactChannel[] = [
  {
    icon: Phone,
    number: "01",
    title: "Call us",
    text: "Speak directly with our team for product, pricing, or distribution enquiries.",
    value: "+91 93799 07171",
    href: "tel:+919379907171",
    cta: "Call now",
  },
  {
    icon: Mail,
    number: "02",
    title: "Email us",
    text: "Send detailed requirements anytime — we reply within one business day.",
    value: "hagnous.bio@gmail.com",
    href: "mailto:hagnous.bio@gmail.com",
    cta: "Write to us",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Visit our office",
    text: "Meet our team at the corporate office to discuss opportunities in person.",
    value: "Vijayanagar, Bengaluru – 560040",
    href: "https://maps.google.com/?q=1st+Floor,+15th+Main+Road,+Maruthi+HBCS+Layout,+Vijayanagar,+Bangalore+560040",
    external: true,
    cta: "Get directions",
  },
  {
    icon: Clock3,
    number: "04",
    title: "Business hours",
    text: "Our team is available through the working week for calls and meetings.",
    value: "Mon – Sat · 9:30 AM – 6:00 PM",
    cta: "IST timezone",
  },
];

export default function ContactCards() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Ways to reach us</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Choose the channel that suits you.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Every enquiry reaches a real person on our team. Pick a direct channel
            below, or use the enquiry form for detailed requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {channels.map(({ icon: Icon, number, title, text, value, href, external, cta }) => {
            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-100 transition group-hover:bg-teal-800 group-hover:text-white">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold tracking-[0.18em] text-slate-300">
                    {number}
                  </span>
                </div>
                <div className="mt-9">
                  <h3 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">{title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{text}</p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="break-words text-sm font-bold text-slate-950">{value}</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    {cta}
                    {href ? (
                      <ArrowUpRight aria-hidden="true" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    ) : null}
                  </p>
                </div>
              </>
            );

            const cardClass =
              "group flex h-full flex-col justify-between rounded-[1.75rem] border border-slate-200 bg-white p-6 transition duration-500 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_60px_rgba(15,23,42,.09)] sm:p-7";

            return href ? (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`${cardClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700`}
              >
                {body}
              </a>
            ) : (
              <article key={title} className={cardClass}>
                {body}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
