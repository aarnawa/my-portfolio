import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Work from "@/components/sections/Work";
import Footer from "@/components/sections/Footer";
import BlogWindow from "@/components/home/BlogWindow";
import { getFeaturedProjects } from "@/lib/projects";
import { getAllPosts, toCard } from "@/lib/blog";

export default function Home() {
  const projects = getFeaturedProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    blurb: p.blurb,
    stack: p.stack,
    metrics: p.metrics,
    timeframe: p.timeframe,
    repo: p.repo,
  }));
  const posts = getAllPosts().map(toCard);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22 overflow-x-clip">
      <Nav />
      <Hero />
      <div className="flex flex-col gap-20 sm:gap-24">
        <BlogWindow posts={posts} />
        <Work items={projects} />
        <Experience />
      </div>
      <Footer />
    </main>
  );
}
