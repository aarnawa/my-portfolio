import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected systems and full-stack projects by Aarnawa Koirala.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <Nav />
      <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-6xl sm:text-8xl pt-14 pb-10 sm:pt-20">
        Work
      </h1>
      <ul className="flex max-w-[980px] flex-col border-t-2 border-ink">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-2 py-6"
            >
              <span className="font-display font-bold tracking-[-0.03em] text-[1.75rem] sm:text-[2.2rem] leading-none group-hover:text-accent transition-colors">
                {p.title}
              </span>
              <span className="pt-1.5 text-[13px] text-faint tabular-nums">
                {p.timeframe}
              </span>
              <span className="col-span-2 max-w-[62ch] text-[15.5px] leading-relaxed text-dim">
                {p.blurb}
              </span>
              <span className="col-span-2 text-[13px] text-faint">
                {p.stack.join(", ")}
                {p.metrics.length > 0 && (
                  <span className="text-accent-deep"> · {p.metrics.join(", ")}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Footer />
    </main>
  );
}
