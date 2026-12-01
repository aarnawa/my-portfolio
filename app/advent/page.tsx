import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import Nav from "@/components/Nav";
import AdventCalendar from "@/components/advent/AdventCalendar";
import Countdown from "@/components/advent/Countdown";
import Snowfall from "@/components/advent/Snowfall";
import {
  ADVENT_DAYS,
  ADVENT_TZ_LABEL,
  getAdventCalendar,
  resolveClock,
} from "@/lib/advent";

export const metadata: Metadata = {
  title: "Advent",
  description:
    "Twenty-five days, twenty-five small builds. A new door opens every day in December.",
};

export default async function AdventPage({ searchParams }: PageProps<"/advent">) {
  await connection();
  const { asOf } = await searchParams;
  // offsetMs is non-zero only while previewing another date in development.
  const { now, offsetMs } = resolveClock(asOf);
  const cal = getAdventCalendar(now);

  let status: string;
  if (cal.openCount === 0) status = `Door 1 opens Dec 1`;
  else if (cal.today) status = `Day ${cal.today} of ${ADVENT_DAYS}`;
  else status = `All ${ADVENT_DAYS} doors open`;

  return (
    <div className="advent-sky tone-dark relative min-h-screen w-full overflow-x-clip text-cream">
      <Snowfall />
      <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-24">
        <Nav tone="dark" />

        <header className="grid gap-8 pt-14 pb-10 sm:pt-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="flex flex-col gap-5">
            <p className="text-[15px] text-cream/60">
              December {cal.year}, {ADVENT_DAYS} doors, one build a day
            </p>
            <h1 className="font-display font-extrabold tracking-[-0.05em] leading-[0.85] text-[5rem] sm:text-[9rem] lg:text-[11rem]">
              Advent
            </h1>
            <p className="text-[1.35rem] sm:text-[1.8rem] leading-[1.2] tracking-[-0.015em] text-cream/85 max-w-[620px]">
              Twenty-five days, twenty-five little builds. Every morning, a new
              door.
            </p>
          </div>
          <dl className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-5 lg:text-right">
            <div className="flex flex-col gap-1">
              <dt className="text-[13px] text-cream/50">Today</dt>
              <dd className="font-display font-bold text-lg sm:text-xl">{status}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[13px] text-cream/50">Shipped</dt>
              <dd className="font-display font-bold text-lg sm:text-xl">
                {cal.shipped} / {ADVENT_DAYS}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[13px] text-cream/50">Next door in</dt>
              <dd className="font-mono text-lg sm:text-xl text-gold">
                <Countdown target={cal.nextUnlockAt} offsetMs={offsetMs} />
              </dd>
            </div>
          </dl>
        </header>

        <AdventCalendar
          doors={cal.doors}
          today={cal.today}
          year={cal.year}
          offsetMs={offsetMs}
        />

        <footer className="mt-16 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-[560px] text-[15px] leading-relaxed text-cream/70">
            A new door opens every night at midnight {ADVENT_TZ_LABEL}. Behind
            each one is something I built that day: a toy, a tool, a weird idea.
            Locked doors stay locked on the server, so no peeking. Every
            day&apos;s code is in{" "}
            <a
              href="https://github.com/aarnawa/advent-2026"
              target="_blank"
              rel="noreferrer"
              className="text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
            >
              aarnawa/advent-2026
            </a>
            .
          </p>
          <Link
            href="/"
            className="text-[14px] text-cream/60 underline decoration-cream/25 underline-offset-4 hover:text-gold hover:decoration-gold"
          >
            back home
          </Link>
        </footer>
      </main>
    </div>
  );
}
