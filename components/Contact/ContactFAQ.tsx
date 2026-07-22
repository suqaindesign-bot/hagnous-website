"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I become a distributor for Hagnous Bioceutical?",
    answer:
      "Contact our business development team through the enquiry form, or reach us directly by phone or email. We will guide you through the distributor registration process, territory discussion, and portfolio onboarding.",
  },
  {
    question: "Do you provide third-party manufacturing services?",
    answer:
      "Yes. We welcome manufacturing and business partnership enquiries. Share your requirements through the form and our team will set up a discussion around capabilities, standards, and timelines.",
  },
  {
    question: "How can I get information about your products?",
    answer:
      "Submit a product enquiry through the contact form or email us directly. Our team will share complete product information, composition details, and availability for your region.",
  },
  {
    question: "How quickly will I receive a response?",
    answer:
      "Our team aims to respond to every enquiry within one business day. Calls during business hours (Mon–Sat, 9:30 AM – 6:00 PM IST) are answered directly.",
  },
  {
    question: "Can healthcare institutions place bulk or recurring orders?",
    answer:
      "Yes. We support structured supply programmes for hospitals, clinics, and healthcare organisations. Choose “Institutional supply” in the enquiry form and we will take it from there.",
  },
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Common questions</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Answers before you ask.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-slate-600 sm:text-lg">
              The questions we hear most from distributors, practitioners, and
              partners. Still unsure? Send us your question — we reply within a
              business day.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(({ question, answer }, index) => {
              const open = openIndex === index;
              const panelId = `${baseId}-faq-panel-${index}`;
              const buttonId = `${baseId}-faq-button-${index}`;

              return (
                <div key={question}>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:py-6"
                  >
                    <span className={`text-base font-extrabold tracking-tight transition sm:text-lg ${open ? "text-teal-800" : "text-slate-950 group-hover:text-teal-800"}`}>
                      {question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                        open
                          ? "rotate-180 border-teal-800 bg-teal-800 text-white"
                          : "border-slate-200 bg-white text-slate-500 group-hover:border-teal-200 group-hover:text-teal-800"
                      }`}
                    >
                      <ChevronDown aria-hidden="true" size={17} />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-6 text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
