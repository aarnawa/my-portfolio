import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import { mdxComponents } from "@/components/mdx-components";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <Nav />
      <article className="max-w-[720px]">
        <header className="flex flex-col gap-4 pt-14 pb-8">
          <p className="text-[14px] text-faint tabular-nums">
            {formatDate(post.date)}, {post.readingMinutes} min read
            {post.tags.length > 0 && `, ${post.tags.join(", ")}`}
          </p>
          <h1 className="font-display font-extrabold tracking-[-0.035em] text-4xl sm:text-6xl leading-[1.02]">
            {post.title}
          </h1>
          <p className="text-dim text-lg leading-relaxed">{post.summary}</p>
        </header>
        <div className="flex flex-col gap-4">
          <MDXRemote source={post.body} components={mdxComponents} />
        </div>
        <p className="pt-10">
          <Link
            href="/blog"
            className="text-accent hover:text-accent-deep text-sm font-semibold"
          >
            all writing
          </Link>
        </p>
      </article>
      <Footer />
    </main>
  );
}
