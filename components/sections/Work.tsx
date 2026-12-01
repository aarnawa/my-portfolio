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

function Toggle({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className="relative mt-2 inline-block h-4 w-4 shrink-0 text-accent"
    >
      <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-current" />
      <span
        className={`absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

const linkCls =
  "underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent";

export default function Work({ items }: { items: WorkItem[] }) {
  // The first project starts open so the section never looks empty.
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(items.slice(0, 1).map((i) => i.slug)),
  );
  const allOpen = items.length > 0 && open.size === items.length;

  function toggle(slug: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-2">
      <SectionHead
        id="work-title"
        count={items.length}
        aside={
          <span className="flex gap-5">
            <button
              type="button"
              onClick={() =>
                setOpen(allOpen ? new Set() : new Set(items.map((i) => i.slug)))
              }
              className={`cursor-pointer ${linkCls}`}
            >
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
            <Link href="/projects" className={linkCls}>
              All work
            </Link>
          </span>
        }
      >
        Projects
      </SectionHead>

      <ul className="flex flex-col">
        {items.map((item) => {
          const Diagram = diagrams[item.slug];
          const isOpen = open.has(item.slug);
          const panelId = `project-${item.slug}`;
          return (
            <li key={item.slug} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => toggle(item.slug)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full cursor-pointer items-start gap-5 py-4 sm:py-5 text-left"
                >
                  <span className="flex min-w-0 grow flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                    <span
                      className={`font-display font-bold tracking-[-0.025em] text-[1.45rem] sm:text-[1.8rem] leading-none transition-colors group-hover:text-accent ${
                        isOpen ? "text-accent" : ""
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="truncate text-[13px] text-faint">
                      {item.stack.join(", ")}
                    </span>
                  </span>
                  <span className="hidden pt-2 text-[13px] text-faint tabular-nums sm:block">
                    {item.timeframe}
                  </span>
                  <Toggle open={isOpen} />
                </button>
              </h3>

              {/* grid-rows 0fr → 1fr animates to the content's real height */}
              <div
                id={panelId}
                role="region"
                aria-label={item.title}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className={`grid gap-8 pb-8 pt-1 transition-opacity duration-300 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <p className="max-w-[56ch] text-[16px] leading-relaxed text-dim">
                        {item.blurb}
                      </p>
                      {item.metrics.length > 0 && (
                        <p className="text-[14px] font-semibold text-accent-deep">
                          {item.metrics.join(", ")}
                        </p>
                      )}
                      <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14.5px] text-ink">
                        <span className="text-faint sm:hidden">{item.timeframe}</span>
                        <Link href={`/projects/${item.slug}`} className={linkCls}>
                          Case study
                        </Link>
                        {item.repo && (
                          <a
                            href={item.repo}
                            target="_blank"
                            rel="noreferrer"
                            className={linkCls}
                          >
                            GitHub
                          </a>
                        )}
                      </p>
                    </div>
                    {Diagram && (
                      <div className="diagram-live border border-line bg-white px-5 py-6">
                        <Diagram />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
