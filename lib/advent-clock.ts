// Date math for the advent calendar, safe to import on the client.

export const ADVENT_YEAR = 2026;
export const ADVENT_DAYS = 25;

// Doors open at midnight US Central. December is always CST (UTC-6), so a
// fixed offset is exact here; change it if you move time zones.
export const UTC_OFFSET_HOURS = 6;
export const ADVENT_TZ_LABEL = "CT";

export function unlockTime(day: number): Date {
  return new Date(Date.UTC(ADVENT_YEAR, 11, day, UTC_OFFSET_HOURS));
}

export function isUnlocked(day: number, now: Date | number): boolean {
  const t = typeof now === "number" ? now : now.getTime();
  return t >= unlockTime(day).getTime();
}

/** How many doors are open at `now`, 0–25. */
export function openDoorCount(now: Date | number): number {
  let count = 0;
  while (count < ADVENT_DAYS && isUnlocked(count + 1, now)) count++;
  return count;
}

export function seasonOver(now: Date | number): boolean {
  return isUnlocked(ADVENT_DAYS + 1, now);
}
