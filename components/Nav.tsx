"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const keys = [
  { href: "/resume", label: "Resume", key: "r" },
  { href: "/links", label: "Links", key: "l" },
  { href: "/advent", label: "Advent", key: "a", festive: true },
] as const;

export default function Nav({ tone = "light" }: { tone?: "light" | "dark" | "sky" }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pressed, setPressed] = useState<string | null>(null);
  const pressedRef = useRef<string | null>(null);

  // Shortcuts: press R, L or A anywhere on the site.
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
        className={`font-display font-bold tracking-[-0.03em] text-[18px] sm:text-[20px] ${
          dark
            ? "text-cream hover:text-gold"
            : tone === "sky"
              ? "text-ground hover:text-periwinkle"
              : "text-ink hover:text-accent"
        }`}
      >
        Home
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
              className={`key key--nav ${festive ? "key--red key--snow" : ""}`}
            >
              <span className="key-label">{k.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
