import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  ADVENT_DAYS,
  ADVENT_TZ_LABEL,
  ADVENT_YEAR,
  UTC_OFFSET_HOURS,
  isUnlocked,
  seasonOver,
  unlockTime,
} from "./advent-clock";

// The advent calendar: one door per day, December 1–25.
// Each day's project lives in content/advent/day-NN.mdx (copy _template.mdx).
// Doors are gated on the server, so a project's content never reaches the
// browser before its door opens.

export { ADVENT_DAYS, ADVENT_TZ_LABEL, ADVENT_YEAR, unlockTime, isUnlocked };

const entrySchema = z.object({
  title: z.string(),
  blurb: z.string(),
  tags: z.array(z.string()).default([]),
  repo: z.url().nullable().default(null),
  demo: z.url().nullable().default(null),
  // Shows a "Source soon" placeholder while there is no repo yet.
  repoSoon: z.boolean().default(false),
  // Slug of a post in content/blog.
  post: z.string().regex(/^[a-z0-9-]+$/).nullable().default(null),
});

export type AdventEntry = z.infer<typeof entrySchema> & {
  day: number;
  body: string;
};

/** What the browser is allowed to see about one door. */
export type AdventDoor =
  | { day: number; state: "locked"; unlocksAt: string }
  | {
      day: number;
      state: "open";
      entry: Omit<AdventEntry, "body"> | null;
    };

export type AdventCalendar = {
  year: number;
  /** Number of doors open right now, 0–25. */
  openCount: number;
  /** The door that opened most recently, while the season is running. */
  today: number | null;
  shipped: number;
  nextUnlockAt: string | null;
  doors: AdventDoor[];
};

const contentDir = path.join(process.cwd(), "content", "advent");
const fileRe = /^day-(\d{2})\.mdx$/;

/**
 * The clock the calendar runs on. In development, `?asOf=2026-12-14`
 * previews the calendar as of that date; production ignores it.
 * `offsetMs` is how far that preview clock is from the real one (0 in prod),
 * so client countdowns can run on the same clock.
 */
export function resolveClock(asOf?: string | string[]): {
  now: Date;
  offsetMs: number;
} {
  const real = Date.now();
  if (
    process.env.NODE_ENV === "development" &&
    typeof asOf === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(asOf)
  ) {
    const [y, m, d] = asOf.split("-").map(Number);
    const now = new Date(Date.UTC(y, m - 1, d, 12 + UTC_OFFSET_HOURS));
    return { now, offsetMs: now.getTime() - real };
  }
  return { now: new Date(real), offsetMs: 0 };
}

export function resolveNow(asOf?: string | string[]): Date {
  return resolveClock(asOf).now;
}

function readEntries(): Map<number, AdventEntry> {
  const entries = new Map<number, AdventEntry>();
  if (!fs.existsSync(contentDir)) return entries;
  for (const file of fs.readdirSync(contentDir)) {
    const match = fileRe.exec(file);
    if (!match) continue;
    const day = Number(match[1]);
    if (day < 1 || day > ADVENT_DAYS) {
      throw new Error(`Advent file "${file}" is outside days 1–${ADVENT_DAYS}`);
    }
    const raw = fs.readFileSync(path.join(contentDir, file), "utf8");
    const { data, content } = matter(raw);
    const parsed = entrySchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Advent file "${file}": ${parsed.error.message}`);
    }
    entries.set(day, { ...parsed.data, day, body: content.trim() });
  }
  return entries;
}

export function getAdventCalendar(now: Date): AdventCalendar {
  const entries = readEntries();
  const doors: AdventDoor[] = [];
  let openCount = 0;
  let shipped = 0;

  for (let day = 1; day <= ADVENT_DAYS; day++) {
    if (isUnlocked(day, now)) {
      openCount++;
      const found = entries.get(day);
      if (found) shipped++;
      const entry = found
        ? {
            day,
            title: found.title,
            blurb: found.blurb,
            tags: found.tags,
            repo: found.repo,
            demo: found.demo,
            repoSoon: found.repoSoon,
            post: found.post,
          }
        : null;
      doors.push({ day, state: "open", entry });
    } else {
      doors.push({
        day,
        state: "locked",
        unlocksAt: unlockTime(day).toISOString(),
      });
    }
  }

  return {
    year: ADVENT_YEAR,
    openCount,
    today: openCount > 0 && !seasonOver(now) ? openCount : null,
    shipped,
    nextUnlockAt:
      openCount < ADVENT_DAYS ? unlockTime(openCount + 1).toISOString() : null,
    doors,
  };
}

export type AdventDayView =
  | { state: "locked"; unlocksAt: string }
  | { state: "open"; entry: AdventEntry | null };

export function getAdventDay(day: number, now: Date): AdventDayView {
  if (!isUnlocked(day, now)) {
    return { state: "locked", unlocksAt: unlockTime(day).toISOString() };
  }
  return { state: "open", entry: readEntries().get(day) ?? null };
}

export function parseDay(value: string): number | null {
  if (!/^\d{1,2}$/.test(value)) return null;
  const day = Number(value);
  return day >= 1 && day <= ADVENT_DAYS ? day : null;
}
