import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    question: "What areas does Hagnous Bioceutical focus on?",
    answer: "Our portfolio is centred on dermatology, skincare, cosmeceuticals, and complementary healthcare solutions designed around practical care needs.",
  },
  {
    question: "Do you work with healthcare and distribution partners?",
    answer: "Yes. We welcome conversations with healthcare professionals, distributors, and organisations that share our commitment to responsible, quality-led care.",
  },
  {
    question: "How does Hagnous approach product quality?",
    answer: "Quality is considered throughout our portfolio process—from formulation intent and manufacturing partnerships to consistency, safety, and ongoing market feedback.",
  },
  {
    question: "Where is Hagnous Bioceutical based?",
    answer: "We are based in Bengaluru, Karnataka, with a growing network and presence across India.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-[#f5f9f8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-800 text-white shadow-[0_12px_30px_rgba(15,118,110,.2)]">
            <MessageCircleQuestion aria-hidden="true" size={23} />
          </span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Good to know</p>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950">
            Questions, answered clearly.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-slate-600">
            A quick introduction to our focus, quality approach, and partnerships.
          </p>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white px-5 shadow-[0_20px_55px_rgba(15,23,42,.06)] sm:px-7">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group" open={index === 0}>
              <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[15px] font-bold leading-6 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:text-base [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown aria-hidden="true" size={19} className="shrink-0 text-teal-700 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-slate-600 sm:text-[15px]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
