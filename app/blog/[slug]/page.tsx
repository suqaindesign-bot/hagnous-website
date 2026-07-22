import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock3 } from "lucide-react";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import { blogPosts, getBlogPost } from "@/data/blogs";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) return { title: "Article not found | Hagnous Bioceutical" };

  return {
    title: `${post.title} | Hagnous Bioceutical`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <article>
          <header className="bg-[#f5faf9] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
            <div className="mx-auto max-w-[980px]">
              <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                <ArrowLeft aria-hidden="true" size={17} /> All insights
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">
                <span>{post.category}</span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock3 aria-hidden="true" size={14} /> {post.readingTime}
                </span>
              </div>
              <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950">
                {post.title}
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                {post.excerpt}
              </p>
            </div>
          </header>

          <div className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-[980px] gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
              <div className="space-y-7 text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
                {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p className="border-l-2 border-teal-700 pl-5 text-sm leading-7 text-slate-500">
                  This article provides general information and does not replace advice from a qualified healthcare professional.
                </p>
              </div>
              <aside className="self-start rounded-[1.5rem] border border-slate-200 bg-[#f4f8f7] p-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-700">Key points</p>
                <ul className="mt-5 space-y-4">
                  {post.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-teal-700" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
