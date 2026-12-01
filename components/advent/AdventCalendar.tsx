"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { AdventDoor } from "@/lib/advent";
import { BULB_COLORS, DOORS, DOOR_ORDER, PAINTS, type DoorSpec } from "./layout";

// ---------- doors the visitor has opened, remembered on this device ----------

const STORE_EVENT = "advent-opened";

function storeKey(year: number) {
  return `advent-opened-${year}`;
}
function subscribeOpened(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(STORE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORE_EVENT, onChange);
  };
}
function readOpened(year: number) {
  try {
    return window.localStorage.getItem(storeKey(year)) ?? "";
  } catch {
    return "";
  }
}
function writeOpened(year: number, days: Set<number>) {
  try {
    window.localStorage.setItem(
      storeKey(year),
      [...days].sort((a, b) => a - b).join(","),
    );
  } catch {
    // private mode: doors just won't stay open
  }
  window.dispatchEvent(new Event(STORE_EVENT));
}

function daysUntil(iso: string, offsetMs: number) {
  return Math.ceil((Date.parse(iso) - (Date.now() + offsetMs)) / 86_400_000);
}

// ---------- pieces ----------

function LightString({
  doors,
  today,
  onBulb,
}: {
  doors: AdventDoor[];
  today: number | null;
  onBulb: (day: number) => void;
}) {
  // Five swags of wire, five bulbs hanging from each.
  const bulbs = doors.map((door, i) => {
    const seg = Math.floor(i / 5);
    const t = ((i % 5) + 0.5) / 5;
    const x = seg * 200 + t * 200;
    const y = (1 - t) ** 2 * 8 + 2 * (1 - t) * t * 58 + t ** 2 * 8;
    const shipped = door.state === "open" && door.entry !== null;
    const isToday = door.day === today && !shipped;
    return { day: door.day, x, y, shipped, isToday, color: BULB_COLORS[i % BULB_COLORS.length] };
  });

  return (
    <svg
      viewBox="0 -4 1000 96"
      className="w-full h-auto overflow-visible"
      role="group"
      aria-label={`${bulbs.filter((b) => b.shipped).length} of 25 lights on, one per shipped project`}
    >
      <path
        d="M0 8 Q100 108 200 8 Q300 108 400 8 Q500 108 600 8 Q700 108 800 8 Q900 108 1000 8"
        fill="none"
        stroke="#14301f"
        strokeWidth="2.2"
      />
      {[0, 200, 400, 600, 800, 1000].map((x) => (
        <circle key={x} cx={x} cy={8} r={3.2} fill="#14301f" />
      ))}
      {bulbs.map((b, i) => (
        <g
          key={b.day}
          transform={`translate(${b.x} ${b.y}) rotate(${(i % 2 ? 1 : -1) * 8})`}
          className="cursor-pointer"
          onClick={() => onBulb(b.day)}
        >
          <title>
            {`Day ${b.day}${b.shipped ? ": shipped" : b.isToday ? ": building today" : ""}`}
          </title>
          <rect x={-3.2} y={-1} width={6.4} height={6} rx={1.2} fill="#2a5a40" />
          <path
            d="M0 4 C 7 7, 7.5 17, 0 23 C -7.5 17, -7 7, 0 4 Z"
            fill={b.shipped || b.isToday ? b.color : "#4a1610"}
            stroke={b.shipped || b.isToday ? "none" : "rgba(255,255,255,0.14)"}
            className={b.shipped ? "bulb-twinkle" : b.isToday ? "bulb-twinkle" : ""}
            style={{
              filter: b.shipped || b.isToday ? `drop-shadow(0 0 7px ${b.color})` : undefined,
              animationDelay: `${(i * 0.37) % 1.8}s`,
              animationDuration: b.isToday ? "0.9s" : undefined,
            }}
          />
          <ellipse cx={-2.2} cy={11} rx={1.3} ry={3} fill="rgba(255,255,255,0.45)" />
        </g>
      ))}
    </svg>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 12 14" width="10" height="12" aria-hidden>
      <rect x="1" y="6" width="10" height="7.5" rx="1.6" fill="currentColor" />
      <path d="M3.3 6V4.3a2.7 2.7 0 0 1 5.4 0V6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function patternStyle(spec: DoorSpec, ink: string): React.CSSProperties {
  switch (spec.pattern) {
    case "stripes":
      return {
        backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 14px, ${ink}22 14px 22px)`,
      };
    case "dots":
      return {
        backgroundImage: `radial-gradient(${ink}30 1.6px, transparent 2px)`,
        backgroundSize: "14px 14px",
      };
    case "ribbon":
      return {
        backgroundImage:
          "linear-gradient(90deg, transparent calc(62% - 14px), #f4c15d calc(62% - 14px), #f4c15d calc(62% + 14px), transparent calc(62% + 14px)), linear-gradient(0deg, transparent calc(58% - 14px), #f4c15d calc(58% - 14px), #f4c15d calc(58% + 14px), transparent calc(58% + 14px))",
      };
    default:
      return {};
  }
}

function DoorNumeral({ day, spec, ink }: { day: number; spec: DoorSpec; ink: string }) {
  // Sized off the door (container units) so it crops the same at every width.
  const tall = spec.h === 2;
  const big = tall && spec.w === 2;
  const byHeight = big ? 66 : tall ? 44 : 86;
  const byWidth = day >= 10 ? (spec.w === 2 ? 70 : 64) : 110;
  const fontSize = `min(${byHeight}cqh, ${byWidth}cqw)`;
  if (spec.numeral === "serif") {
    return (
      <span
        className="font-serif italic leading-[0.8] tracking-[-0.04em]"
        style={{ color: ink, fontSize }}
      >
        {day}
      </span>
    );
  }
  return (
    <span
      className="font-display font-extrabold leading-[0.8] tracking-[-0.055em] [font-variation-settings:'wdth'_75]"
      style={
        spec.numeral === "outline"
          ? { color: "transparent", WebkitTextStroke: `2px ${ink}`, fontSize }
          : { color: ink, fontSize }
      }
    >
      {day}
    </span>
  );
}

// ---------- the calendar ----------

export default function AdventCalendar({
  doors,
  today,
  year,
  offsetMs,
}: {
  doors: AdventDoor[];
  today: number | null;
  year: number;
  offsetMs: number;
}) {
  const raw = useSyncExternalStore(
    subscribeOpened,
    () => readOpened(year),
    () => "",
  );
  const opened = useMemo(
    () => new Set(raw.split(",").filter(Boolean).map(Number)),
    [raw],
  );
  const [wiggle, setWiggle] = useState<{ day: number; n: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const byDay = useMemo(() => new Map(doors.map((d) => [d.day, d])), [doors]);

  function say(text: string) {
    window.clearTimeout(toastTimer.current);
    setToast((t) => ({ text, n: (t?.n ?? 0) + 1 }));
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }

  function shake(day: number) {
    setWiggle((w) => ({ day, n: (w?.n ?? 0) + 1 }));
  }

  function onDoor(door: AdventDoor) {
    if (door.state === "locked") {
      shake(door.day);
      const days = daysUntil(door.unlocksAt, offsetMs);
      say(
        days <= 1
          ? `No peeking. Door ${door.day} opens at midnight.`
          : `No peeking. Door ${door.day} opens in ${days} days.`,
      );
      return;
    }
    // Read storage fresh rather than the render snapshot, so fast clicks
    // don't overwrite each other.
    const next = new Set(readOpened(year).split(",").filter(Boolean).map(Number));
    if (next.has(door.day)) next.delete(door.day);
    else next.add(door.day);
    writeOpened(year, next);
  }

  function onBulb(day: number) {
    const door = byDay.get(day);
    if (!door) return;
    document.getElementById(`door-${day}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    shake(day);
    if (door.state === "locked") say(`Day ${day} is still dark.`);
    else if (door.entry) say(`Day ${day}: ${door.entry.title}`);
    else say(`Day ${day} is still in the oven.`);
  }

  const anyOpened = [...opened].some((d) => byDay.get(d)?.state === "open");

  return (
    <div className="flex flex-col gap-8">
      <LightString doors={doors} today={today} onBulb={onBulb} />

      {/* the box */}
      <div className="relative rounded-[22px] bg-[#1c0605] p-2.5 sm:p-3.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(246,233,218,0.08)]">
        <div className="advent-grid grid grid-cols-3 lg:grid-cols-6 auto-rows-[118px] sm:auto-rows-[136px] lg:auto-rows-[148px] gap-2 sm:gap-3 [grid-auto-flow:dense]">
          {DOOR_ORDER.map((day) => {
            const door = byDay.get(day)!;
            const spec = DOORS[day];
            const paint = PAINTS[spec.paint];
            const isOpen = door.state === "open" && opened.has(day);
            const isToday = day === today;
            const label =
              door.state === "locked"
                ? `Day ${day}, locked until December ${day}`
                : isOpen
                  ? `Close door ${day}`
                  : `Open door ${day}`;
            return (
              <div
                key={day}
                id={`door-${day}`}
                className={`door-cell door-scene relative scroll-mt-24 ${isOpen ? "z-10" : ""}`}
                data-open={isOpen}
                data-state={door.state}
                style={
                  {
                    "--c": spec.col,
                    "--r": spec.row,
                    "--w": spec.w,
                    "--h": spec.h,
                  } as React.CSSProperties
                }
              >
                {/* behind the door */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#120302] shadow-[inset_0_0_0_1px_rgba(246,233,218,0.07),inset_0_14px_30px_rgba(0,0,0,0.7)]"
                  style={
                    door.state === "open" && !isOpen
                      ? {
                          backgroundImage:
                            "radial-gradient(circle at 12% 50%, rgba(244,193,93,0.55), transparent 65%)",
                        }
                      : undefined
                  }
                >
                  {door.state === "open" && isOpen && (
                    door.entry ? (
                      <Link
                        href={`/advent/${day}`}
                        tabIndex={isOpen ? 0 : -1}
                        className="group/in flex h-full flex-col justify-between p-3 sm:p-4 pl-5 sm:pl-6 text-cream"
                      >
                        <span className="font-mono text-[9.5px] tracking-[0.16em] text-gold">
                          DAY {String(day).padStart(2, "0")}
                        </span>
                        <span className="font-display font-bold tracking-[-0.02em] text-[15px] sm:text-[17px] leading-[1.1] line-clamp-3">
                          {door.entry.title}
                        </span>
                        <span className="font-serif italic text-gold text-[15px] group-hover/in:translate-x-1 transition-transform">
                          open it →
                        </span>
                      </Link>
                    ) : (
                      <div className="flex h-full flex-col items-start justify-end gap-1 p-3 sm:p-4 pl-5 sm:pl-6 text-cream">
                        <span aria-hidden className="relative mb-1 flex gap-1.5 pl-1">
                          {[0, 0.5, 1].map((d) => (
                            <span
                              key={d}
                              className="steam block h-3 w-1 rounded-full bg-cream/50"
                              style={{ animationDelay: `${d}s` }}
                            />
                          ))}
                        </span>
                        <span className="font-serif italic text-[17px] leading-tight">
                          Still in the oven.
                        </span>
                        <span className="font-mono text-[9.5px] tracking-[0.12em] text-cream/55">
                          {isToday ? "BUILDING TODAY" : "COMING SOON"}
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* the door itself */}
                <button
                  type="button"
                  onClick={() => onDoor(door)}
                  aria-label={label}
                  aria-expanded={door.state === "open" ? isOpen : undefined}
                  className={`door-leaf absolute inset-0 rounded-[10px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isToday && !isOpen ? "today-glow" : ""
                  }`}
                >
                  <span
                    key={wiggle?.day === day ? wiggle.n : 0}
                    className={`absolute inset-0 block [transform-style:preserve-3d] ${wiggle?.day === day ? "wiggle" : ""}`}
                  >
                    {/* front */}
                    <span
                      className="perf absolute inset-0 overflow-hidden rounded-[10px] [backface-visibility:hidden] [container-type:size] shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                      style={{
                        backgroundColor: paint.face,
                        ...patternStyle(spec, paint.ink),
                        outlineColor: paint.perf,
                      }}
                    >
                      <span
                        className="absolute left-3 top-2.5 flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.14em]"
                        style={{ color: paint.sub }}
                      >
                        {door.state === "locked" && <Lock />}
                        DEC {String(day).padStart(2, "0")}
                      </span>
                      {isToday && (
                        <span className="absolute right-2.5 top-2 rounded-full bg-gold px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-night">
                          TODAY
                        </span>
                      )}
                      <span className="absolute -bottom-[0.06em] right-2 sm:right-3 select-none">
                        <DoorNumeral day={day} spec={spec} ink={paint.ink} />
                      </span>
                    </span>
                    {/* back of the door */}
                    <span className="absolute inset-0 rounded-[10px] bg-[#e9d6c1] [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-cream/55">
        <span>Opened doors stay open on this device.</span>
        {anyOpened && (
          <button
            type="button"
            onClick={() => writeOpened(year, new Set())}
            className="underline decoration-dotted underline-offset-4 hover:text-gold"
          >
            close all doors
          </button>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {toast && (
          <span
            key={toast.n}
            className="rise rounded-full bg-cream px-4 py-2.5 text-[14px] font-medium text-night shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
          >
            {toast.text}
          </span>
        )}
      </div>
    </div>
  );
}
