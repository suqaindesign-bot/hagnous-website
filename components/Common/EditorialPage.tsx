import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import HeroTopBar from "@/components/Hero/HeroTopBar";

interface EditorialSection {
  title: string;
  description: string;
}

interface EditorialPageProps {
  eyebrow: string;
  title: string;
  description: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sections: EditorialSection[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export default function EditorialPage({
  eyebrow,
  title,
  description,
  sectionEyebrow,
  sectionTitle,
  sections,
  ctaTitle,
  ctaDescription,
  ctaHref = "/contact",
  ctaLabel = "Contact our team",
}: EditorialPageProps) {
  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <section className="bg-[#f5faf9] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950">
              {title}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              {description}
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">
                  {sectionEyebrow}
                </p>
                <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-slate-950">
                  {sectionTitle}
                </h2>
              </div>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {sections.map((section, index) => (
                  <article key={section.title} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:py-9">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-teal-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                        {section.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        {section.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
          <div className="mx-auto max-w-[1240px] rounded-[1.75rem] bg-teal-900 px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-200">
                <CheckCircle2 aria-hidden="true" size={16} /> Hagnous Bioceutical
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {ctaTitle}
              </h2>
              <p className="mt-4 text-sm leading-7 text-teal-50 sm:text-base">
                {ctaDescription}
              </p>
            </div>
            <Link
              href={ctaHref}
              className="mt-8 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-teal-900 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-0"
            >
              {ctaLabel}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
