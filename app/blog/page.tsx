import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Insights | Hagnous Bioceutical",
  description:
    "Read practical perspectives from Hagnous Bioceutical on skincare, product quality, and healthcare partnerships.",
};

export default function BlogPage() {
  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <section className="bg-[#f5faf9] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">
              Hagnous insights
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950">
              Practical thinking for better healthcare decisions.
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              Perspectives on skin health, quality-led product development, and dependable business partnerships.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex h-full flex-col rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,.06)] transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_55px_rgba(15,23,42,.1)] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-extrabold uppercase tracking-[0.14em]">
                  <span className="text-teal-700">{post.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Clock3 aria-hidden="true" size={13} /> {post.readingTime}
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight text-slate-950">
                  {post.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.slug}`} className="mt-7 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-teal-800 px-5 text-sm font-bold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                  Read article <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
