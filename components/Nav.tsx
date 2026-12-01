"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const keys = [
  { href: "/resume", label: "Résumé", key: "r" },
  { href: "/links", label: "Links", key: "l" },
  { href: "/advent", label: "Advent", key: "a", festive: true },
] as const;

function Snowflake() {
  return (
    <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M6 1v10M1.7 3.5l8.6 5M1.7 8.5l8.6-5" />
      </g>
    </svg>
  );
}

export default function Nav({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pressed, setPressed] = useState<string | null>(null);
  const pressedRef = useRef<string | null>(null);

  // The legends are real shortcuts: press R, L or A anywhere on the site.
  useEffect(() => {
    function isTyping(target: EventTarget | null) {
      const el = target as HTMLElement | null;
      if (!el) return false;
      return (
        el.isContentEditable ||
        el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.tagName === "SELECT"
      );
    }
    function onDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || isTyping(e.target)) {
        return;
      }
      const hit = keys.find((k) => k.key === e.key.toLowerCase());
      if (!hit) return;
      pressedRef.current = hit.key;
      setPressed(hit.key);
      router.prefetch(hit.href);
    }
    function onUp(e: KeyboardEvent) {
      const was = pressedRef.current;
      if (!was) return;
      pressedRef.current = null;
      setPressed(null);
      const hit = keys.find((k) => k.key === e.key.toLowerCase());
      if (hit && hit.key === was && pathname !== hit.href) {
        router.push(hit.href);
      }
    }
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [pathname, router]);

  const dark = tone === "dark";

  return (
    <header
      className={`flex items-center justify-between gap-4 ${dark ? "tone-dark" : ""}`}
    >
      <Link
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
        className={`font-display font-extrabold tracking-[-0.03em] text-[17px] sm:text-[19px] ${
          dark ? "text-cream hover:text-gold" : "text-ink hover:text-accent"
        }`}
      >
        Aarnawa<span className="hidden sm:inline"> Koirala</span>
        <span className={dark ? "text-gold" : "text-accent"}>.</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-2 sm:gap-3 pt-1">
        {keys.map((k) => {
          const current = pathname === k.href || pathname.startsWith(`${k.href}/`);
          const festive = "festive" in k && k.festive;
          return (
            <Link
              key={k.href}
              href={k.href}
              aria-current={current ? "page" : undefined}
              aria-keyshortcuts={k.key.toUpperCase()}
              data-pressed={pressed === k.key}
              className={`key ${festive ? "key--red key--snow" : ""}`}
            >
              <span className="key-legend">
                <span>{k.key.toUpperCase()}</span>
                {festive && !current && <Snowflake />}
              </span>
              <span className="key-label">{k.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
