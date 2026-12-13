import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Work from "@/components/sections/Work";
import Footer from "@/components/sections/Footer";
import NightSky from "@/components/home/NightSky";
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
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <div className="relative isolate -mt-6 pt-6 sm:-mt-10 sm:pt-10">
        <NightSky />
        <Nav tone="sky" />
        <Hero />
      </div>
      <div className="flex flex-col gap-20 sm:gap-24">
        <BlogWindow posts={posts} />
        <Experience />
        <Work items={projects} />
      </div>
      <Footer />
    </main>
  );
}
