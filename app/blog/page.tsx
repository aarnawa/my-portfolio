import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on systems, debugging, and things I build.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <Nav />
      <h1 className="font-display font-extrabold tracking-[-0.04em] text-5xl sm:text-7xl pt-14 pb-10">
        Writing<span className="text-accent">.</span>
      </h1>
      {posts.length === 0 && (
        <p className="max-w-[980px] border-t border-line pt-6 text-dim text-lg">
          Nothing here yet. The first post is on its way.
        </p>
      )}
      <ul className="flex flex-col max-w-[980px] border-t border-line empty:hidden">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/blog/${p.slug}`}
              className="group grid gap-2 py-6 sm:grid-cols-[150px_1fr] sm:gap-8"
            >
              <span className="font-mono text-[11px] text-faint pt-1.5 tabular-nums">
                {formatDate(p.date)} · {p.readingMinutes} min
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-display font-bold tracking-[-0.02em] text-2xl sm:text-[1.75rem] leading-tight group-hover:text-accent transition-colors">
                  {p.title}
                </span>
                <span className="text-dim text-[15px] leading-relaxed max-w-[640px]">
                  {p.summary}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Footer />
    </main>
  );
}
