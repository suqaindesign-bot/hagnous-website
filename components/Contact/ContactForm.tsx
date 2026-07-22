"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Headset,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import useSafeMotion from "@/lib/useSafeMotion";

const enquiryTypes = [
  "Product enquiry",
  "Distribution partnership",
  "Manufacturing collaboration",
  "Institutional supply",
  "Other",
];

const fieldClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4.5 py-3.5 text-[15px] text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 user-invalid:border-red-300 user-invalid:ring-4 user-invalid:ring-red-500/5";

const labelClass = "mb-2 block text-sm font-bold text-slate-800";

export default function ContactForm() {
  const canAnimate = useSafeMotion();
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const interest = new URLSearchParams(window.location.search).get("interest");
    if (interest === "distribution" && selectRef.current) {
      selectRef.current.value = "Distribution partnership";
    }
  }, []);

  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 24 } : false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const name = String(formData.get("name") || "");
  const email = String(formData.get("email") || "");
  const phone = String(formData.get("phone") || "");
  const subject = String(formData.get("subject") || "");
  const message = String(formData.get("message") || "");

  const whatsappMessage = `*📩 New Enquiry - Hagnous Bioceutical*

👤 *Name:* ${name}

📧 *Email:* ${email}

📱 *Phone:* ${phone || "Not Provided"}

📋 *Enquiry Type:* ${subject}

💬 *Message:*
${message}`;

  const whatsappNumber = "919379907171";

const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(
  whatsappMessage
)}`;

window.location.href = whatsappURL;

  form.reset();

  setFormStatus("success");
  setFeedback("Redirecting to WhatsApp...");
}

  return (
    <section id="contact-form" className="relative scroll-mt-24 overflow-hidden bg-[#f4f8f7] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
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
        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Enquiry form</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
              Tell us what you need.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Share your requirements and the right person on our team will get
            back to you — usually within one business day.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.18fr_0.82fr] lg:gap-6">
          {/* Form card */}
          <motion.div
            {...reveal(0)}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,.07)] sm:p-8 lg:p-10"
          >
            <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full name <span aria-hidden="true" className="text-teal-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email address <span aria-hidden="true" className="text-teal-700">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone number <span className="font-semibold text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    maxLength={30}
                    autoComplete="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className={labelClass}>
                    Enquiry type <span aria-hidden="true" className="text-teal-700">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    ref={selectRef}
                    defaultValue={enquiryTypes[0]}
                    className={`${fieldClass} cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23475569%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_1.1rem_center] bg-no-repeat pr-11`}
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your message <span aria-hidden="true" className="text-teal-700">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  placeholder="Tell us about your requirements, market, or the products you are interested in…"
                  className={`${fieldClass} resize-none leading-7`}
                />
              </div>

              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-7 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(15,118,110,.24)] transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <Send aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-0.5" />
                  {formStatus === "submitting" ? "Sending…" : "Send via WhatsApp"}
                </button>
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <ShieldCheck aria-hidden="true" size={15} className="shrink-0 text-teal-700" />
                  Your details are used only to respond to this enquiry.
                </p>
              </div>

              <div aria-live="polite" className="min-h-6">
                {feedback ? (
                  <p
                    className={`inline-flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${
                      formStatus === "error"
                        ? "bg-red-50 text-red-800 ring-1 ring-red-100"
                        : "bg-teal-50 text-teal-900 ring-1 ring-teal-100"
                    }`}
                  >
                    {formStatus === "error" ? (
                      <AlertCircle aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                    ) : (
                      <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                    )}
                    {feedback}
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>

          {/* Side rail */}
          <motion.aside {...reveal(0.08)} className="flex flex-col gap-5">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">
                Prefer to talk first?
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-600">
                Skip the form and reach the team directly — we are happy to walk
                you through the portfolio or partnership process.
              </p>
              <div className="mt-6 space-y-4">
                <a
                  href="tel:+919379907171"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-teal-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm ring-1 ring-slate-200 transition group-hover:bg-teal-800 group-hover:text-white">
                    <Phone aria-hidden="true" size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Call</span>
                    <span className="block text-sm font-extrabold text-slate-950">+91 93799 07171</span>
                  </span>
                </a>
                <a
                  href="mailto:hagnous.bio@gmail.com"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-teal-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm ring-1 ring-slate-200 transition group-hover:bg-teal-800 group-hover:text-white">
                    <Mail aria-hidden="true" size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Email</span>
                    <span className="block break-all text-sm font-extrabold text-slate-950">hagnous.bio@gmail.com</span>
                  </span>
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm ring-1 ring-slate-200">
                    <Clock3 aria-hidden="true" size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Hours</span>
                    <span className="block text-sm font-extrabold text-slate-950">Mon – Sat · 9:30 AM – 6:00 PM</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[1.75rem] bg-teal-900 p-6 text-white shadow-[0_24px_60px_rgba(15,118,110,.2)] sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
                  backgroundSize: "56px 56px",
                  maskImage: "linear-gradient(to bottom,black,transparent)",
                }}
              />
              <div className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                  <Headset aria-hidden="true" size={20} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight sm:text-xl">
                  A real person replies.
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-teal-50/85">
                  Every enquiry is reviewed by our business team — no automated
                  responses, no waiting queues. Expect a reply within one
                  business day.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}