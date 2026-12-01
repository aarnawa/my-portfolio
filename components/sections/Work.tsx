import Link from "next/link";
import { diagrams } from "@/components/diagrams";

export type WorkItem = {
  slug: string;
  title: string;
  blurb: string;
  stack: string[];
  metrics: string[];
  timeframe: string;
};

export default function Work({ items }: { items: WorkItem[] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="work-title"
          className="font-display font-extrabold tracking-[-0.035em] text-4xl sm:text-5xl"
        >
          Projects<span className="text-accent">.</span>
        </h2>
        <Link
          href="/projects"
          className="font-mono text-[11px] tracking-[0.12em] uppercase text-faint hover:text-accent"
        >
          All work →
        </Link>
      </div>
      <ul className="flex flex-col gap-4">
        {items.map((item, i) => {
          const Diagram = diagrams[item.slug];
          return (
            <li key={item.slug}>
              <Link
                href={`/projects/${item.slug}`}
                className="diagram-live group grid gap-6 rounded-[10px] bg-card p-5 sm:p-8 shadow-card ring-1 ring-black/[0.04] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-20px_rgba(20,21,24,0.35)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center"
              >
                <div className="flex flex-col gap-3">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint tabular-nums">
                    {String(i + 1).padStart(2, "0")} · {item.timeframe.toUpperCase()}
                  </p>
                  <h3 className="font-display font-extrabold tracking-[-0.03em] text-[2rem] sm:text-[2.4rem] leading-none group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-dim text-[15px] sm:text-base leading-relaxed max-w-[520px]">
                    {item.blurb}
                  </p>
                  {item.metrics.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5 pt-1">
                      {item.metrics.map((m) => (
                        <li
                          key={m}
                          className="rounded-full bg-accent/[0.08] px-2.5 py-1 text-[12px] font-semibold text-accent-deep"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[13px]">
                    <span className="font-mono text-[11px] text-faint">
                      {item.stack.join(" · ")}
                    </span>
                    <span className="font-semibold text-accent">
                      Case study{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </p>
                </div>
                {Diagram && (
                  <div className="rounded-[8px] bg-ground/70 p-4 sm:p-6 flex items-center justify-center">
                    <Diagram />
                  </div>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
