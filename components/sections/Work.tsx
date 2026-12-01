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
};

const captions: Record<string, string> = {
  pintos: "How priority donation passes through a lock",
  "memory-allocator": "Neighbouring free blocks coalescing into one",
  educanation: "One request, React to Postgres and back",
};

export default function Work({ items }: { items: WorkItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const Preview = current ? diagrams[current.slug] : undefined;

  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-2">
      <SectionHead
        id="work-title"
        aside={
          <Link
            href="/projects"
            className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            All work
          </Link>
        }
      >
        Projects
      </SectionHead>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14">
        <ol className="flex flex-col">
          {items.map((item, i) => {
            const Diagram = diagrams[item.slug];
            const on = i === active;
            return (
              <li key={item.slug} className="border-b border-line">
                <Link
                  href={`/projects/${item.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-2 py-6"
                >
                  <span
                    className={`font-display font-bold tracking-[-0.03em] text-[1.75rem] sm:text-[2.2rem] leading-none transition-colors ${
                      on ? "lg:text-accent" : ""
                    } group-hover:text-accent`}
                  >
                    {item.title}
                  </span>
                  <span className="pt-1.5 text-[13px] text-faint tabular-nums">
                    {item.timeframe}
                  </span>
                  <span className="col-span-2 max-w-[54ch] text-[15.5px] leading-relaxed text-dim">
                    {item.blurb}
                  </span>
                  <span className="col-span-2 text-[13px] text-faint">
                    {item.stack.join(", ")}
                    {item.metrics[0] && (
                      <span className="text-accent-deep"> · {item.metrics[0]}</span>
                    )}
                  </span>
                  {Diagram && (
                    <span className="col-span-2 mt-3 block lg:hidden">
                      <Diagram />
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ol>

        {Preview && (
          <figure className="diagram-live hidden lg:block lg:pt-6">
            <div className="sticky top-8 flex flex-col gap-4">
              <div className="border border-line bg-white px-6 py-8">
                <Preview />
              </div>
              <figcaption className="text-[13px] text-faint">
                <span className="text-ink">Fig. {active + 1}</span>{" "}
                {captions[current.slug] ?? current.title}
              </figcaption>
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
