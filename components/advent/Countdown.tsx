"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/**
 * Time left until `target`. `offsetMs` shifts the clock so a dev preview
 * (?asOf=) counts down from the previewed moment, not the real one.
 */
export function useRemaining(target: string | null, offsetMs = 0) {
  const targetMs = target ? Date.parse(target) : null;
  return useSyncExternalStore(
    subscribe,
    () =>
      targetMs === null
        ? null
        : Math.max(0, Math.floor((targetMs - (Date.now() + offsetMs)) / 1000)),
    () => null,
  );
}

export function formatRemaining(seconds: number) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const hms = [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  return d > 0 ? `${d}d ${hms}` : hms;
}

export default function Countdown({
  target,
  offsetMs = 0,
}: {
  target: string | null;
  offsetMs?: number;
}) {
  const router = useRouter();
  const remaining = useRemaining(target, offsetMs);

  // When a door's time comes, fetch the calendar again so it opens.
  useEffect(() => {
    if (remaining === 0 && offsetMs === 0) router.refresh();
  }, [remaining, offsetMs, router]);

  if (!target) return <span>all doors open</span>;
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {remaining === null ? "--:--:--" : formatRemaining(remaining)}
    </span>
  );
}
