import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import { getAllProjects } from "@/lib/projects";

const bands = [
  { bg: "#3d52a0", fg: "#ede8f5", soft: "#d3dbf0" }, // deep blue
  { bg: "#7091e6", fg: "#1c2452", soft: "#1c2452" }, // cornflower
  { bg: "#adbbda", fg: "#1c2452", soft: "#2c3d80" }, // periwinkle
  { bg: "#8697c4", fg: "#1c2452", soft: "#1c2452" }, // slate
  { bg: "#1c2452", fg: "#ede8f5", soft: "#adbbda" }, // navy
];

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
      <ul className="mx-[calc(50%-50vw)]">
        {projects.map((p, i) => {
          const band = bands[i % bands.length];
          return (
            <li key={p.slug} style={{ backgroundColor: band.bg, color: band.fg }}>
              <Link
                href={`/projects/${p.slug}`}
                className="group mx-auto grid w-full max-w-[1200px] gap-x-6 gap-y-3 px-5 py-9 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-12 sm:py-12"
              >
                <span className="font-display font-extrabold tracking-[-0.04em] text-[2rem] sm:text-[3rem] leading-[0.95] transition-[font-variation-settings] duration-300 [font-variation-settings:'wdth'_100] group-hover:[font-variation-settings:'wdth'_85]">
                  {p.title}
                </span>
                <span className="text-[15px] tabular-nums sm:pt-3" style={{ color: band.soft }}>
                  {p.timeframe}
                </span>
                <span className="max-w-[62ch] text-[17px] leading-relaxed sm:col-span-2">
                  {p.blurb}
                </span>
                <span className="text-[15px] sm:col-span-2" style={{ color: band.soft }}>
                  {p.stack.join(", ")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Footer />
    </main>
  );
}
