"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  ADVENT_DAYS,
  ADVENT_YEAR,
  openDoorCount,
  seasonOver,
} from "@/lib/advent-clock";

// -1 before hydration, 0–25 doors open, 26 once the season is over.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}
function snapshot() {
  const now = Date.now();
  return seasonOver(now) ? ADVENT_DAYS + 1 : openDoorCount(now);
}

export default function AdventSticker() {
  const count = useSyncExternalStore(subscribe, snapshot, () => -1);

  const numeral = count > 0 && count <= ADVENT_DAYS ? count : ADVENT_DAYS;
  let headline = "Advent";
  let sub = "25 doors, one small build a day.";
  if (count === 0) {
    headline = "Opens Dec 1";
  } else if (count > 0 && count <= ADVENT_DAYS) {
    headline = `Door ${count}`;
    sub = "is open. See what's behind it.";
  } else if (count > ADVENT_DAYS) {
    headline = "All 25";
    sub = "doors are open. Every build.";
  }

  return (
    <Link
      href="/advent"
      className="group relative block w-full h-[150px] sm:h-[170px] lg:w-[250px] lg:h-[310px] lg:rotate-[3deg] lg:hover:rotate-0 transition-transform duration-500 [perspective:1000px]"
      aria-label={`Advent calendar: ${headline} ${sub}`}
    >
      {/* behind the door */}
      <span className="absolute inset-0 rounded-[16px] bg-night flex items-center justify-end lg:justify-center pr-6 lg:pr-0 lg:items-end lg:pb-8">
        <span className="font-serif italic text-gold text-xl">peek inside →</span>
      </span>
      {/* the door */}
      <span className="door-leaf absolute inset-0 rounded-[16px] bg-accent perf overflow-hidden shadow-[0_18px_40px_-12px_rgba(163,33,21,0.55)] group-hover:[transform:rotateY(-26deg)]">
        <span
          aria-hidden
          className="absolute right-6 -bottom-9 lg:bottom-auto lg:right-2 lg:-top-14 font-display font-extrabold leading-none tracking-[-0.06em] text-[170px] lg:text-[270px] text-[#c22417] [font-variation-settings:'wdth'_75] select-none"
        >
          {numeral}
        </span>
        <span className="absolute inset-0 flex flex-col justify-between p-5 lg:p-6 text-cream">
          <span className="font-mono text-[10.5px] tracking-[0.16em] text-cream/80">
            DEC · {ADVENT_YEAR}
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-display font-extrabold tracking-[-0.03em] text-[1.7rem] lg:text-[2.1rem] leading-[0.95]">
              {headline}
            </span>
            <span className="font-serif italic text-[17px] leading-snug text-cream/90 max-w-[26ch]">
              {sub}
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
