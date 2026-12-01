"use client";

import Link from "next/link";
import { useState } from "react";
import SectionHead from "@/components/SectionHead";
import { diagrams } from "@/components/diagrams";

export type WorkItem = {
  slug: string;
  title: string;
  blurb: string;
  stack: string[];
  metrics: string[];
  timeframe: string;
  repo: string | null;
};

// The projects are a pile of blues: each one is a full-width band.
const bands = [
  { bg: "#3d52a0", fg: "#ede8f5", soft: "#d3dbf0" }, // deep blue
  { bg: "#7091e6", fg: "#1c2452", soft: "#1c2452" }, // cornflower
  { bg: "#adbbda", fg: "#1c2452", soft: "#2c3d80" }, // periwinkle
  { bg: "#8697c4", fg: "#1c2452", soft: "#1c2452" }, // slate
  { bg: "#1c2452", fg: "#ede8f5", soft: "#adbbda" }, // navy
];

function Toggle({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative mt-3 inline-block h-5 w-5 shrink-0">
      <span className="absolute left-0 top-1/2 h-[2.5px] w-5 -translate-y-1/2 rounded-full bg-current" />
      <span
        className={`absolute left-1/2 top-0 h-5 w-[2.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

const link =
  "font-semibold underline decoration-2 underline-offset-[5px] decoration-current/40 hover:decoration-current";

export default function Work({ items }: { items: WorkItem[] }) {
  // The first project starts open so the pile shows what's inside.
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(items.slice(0, 1).map((i) => i.slug)),
  );
  const allOpen = items.length > 0 && open.size === items.length;
  const [shown, setShown] = useState(true);

  function toggle(slug: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  return (
    <section id="work" aria-labelledby="work-title">
      <SectionHead
        id="work-title"
        count={items.length}
        collapse={{
          open: shown,
          onToggle: () => setShown((v) => !v),
          controls: "work-list",
        }}
        aside={
          <span className={`flex gap-5 text-ink ${shown ? "" : "invisible"}`}>
            <button
              type="button"
              onClick={() =>
                setOpen(allOpen ? new Set() : new Set(items.map((i) => i.slug)))
              }
              className={`cursor-pointer ${link}`}
            >
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
            <Link href="/projects" className={link}>
              All work
            </Link>
          </span>
        }
      >
        Projects
      </SectionHead>

      <div
        id="work-list"
        inert={!shown}
        className={`mx-[calc(50%-50vw)] grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          shown ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul>
            {items.map((item, i) => {
              const band = bands[i % bands.length];
              const Diagram = diagrams[item.slug];
              const isOpen = open.has(item.slug);
              const panelId = `project-${item.slug}`;
              return (
                <li
                  key={item.slug}
                  style={{ backgroundColor: band.bg, color: band.fg }}
                >
                  <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-12">
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggle(item.slug)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="group flex w-full cursor-pointer items-start gap-6 py-7 sm:py-9 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current"
                      >
                        <span className="flex min-w-0 grow flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                          <span className="font-display font-extrabold tracking-[-0.04em] text-[2rem] sm:text-[3rem] leading-[0.95] transition-[font-variation-settings] duration-300 [font-variation-settings:'wdth'_100] group-hover:[font-variation-settings:'wdth'_85]">
                            {item.title}
                          </span>
                          <span
                            className="text-[15px]"
                            style={{ color: band.soft }}
                          >
                            {item.stack.join(", ")}
                          </span>
                        </span>
                        <span
                          className="hidden pt-3 text-[15px] tabular-nums sm:block"
                          style={{ color: band.soft }}
                        >
                          {item.timeframe}
                        </span>
                        <Toggle open={isOpen} />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-label={item.title}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid gap-8 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
                          <div className="flex flex-col gap-5">
                            <p className="max-w-[54ch] text-[17px] leading-relaxed">
                              {item.blurb}
                            </p>
                            {item.metrics.length > 0 && (
                              <p
                                className="text-[15px] font-semibold"
                                style={{ color: band.soft }}
                              >
                                {item.metrics.join(", ")}
                              </p>
                            )}
                            <p className="flex flex-wrap gap-x-6 gap-y-1 text-[15.5px]">
                              <span
                                className="sm:hidden"
                                style={{ color: band.soft }}
                              >
                                {item.timeframe}
                              </span>
                              <Link
                                href={`/projects/${item.slug}`}
                                className={link}
                              >
                                Read the case study
                              </Link>
                              {item.repo && (
                                <a
                                  href={item.repo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={link}
                                >
                                  See the code
                                </a>
                              )}
                            </p>
                          </div>
                          {Diagram && (
                            <div className="diagram-live rounded-[18px] bg-[#f9f7fd] px-5 py-6 text-ink rotate-[-0.6deg]">
                              <Diagram />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
