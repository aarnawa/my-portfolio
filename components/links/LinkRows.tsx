"use client";

import Link from "next/link";
import { useState } from "react";

type Row = {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
  copy?: string;
};

const rows: Row[] = [
  { label: "GitHub", handle: "github.com/aarnawa05", href: "https://github.com/aarnawa05", external: true },
  { label: "LinkedIn", handle: "linkedin.com/in/aarnawa", href: "https://linkedin.com/in/aarnawa", external: true },
  {
    label: "Email",
    handle: "aarnawakoirala@gmail.com",
    href: "mailto:aarnawakoirala@gmail.com",
    copy: "aarnawakoirala@gmail.com",
  },
  { label: "Résumé", handle: "one page, PDF", href: "/resume" },
  { label: "Writing", handle: "notes on systems & builds", href: "/blog" },
  { label: "Advent", handle: "25 doors, one build a day", href: "/advent" },
];

export default function LinkRows() {
  const [copied, setCopied] = useState(false);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.assign(`mailto:${text}`);
    }
  }

  return (
    <ul className="flex flex-col border-t border-ink/90">
      {rows.map((r, i) => {
        const inner = (
          <>
            {/* red fill that wipes in from the left on hover */}
            <span
              aria-hidden
              className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100"
            />
            <span className="relative flex w-full items-baseline gap-4 sm:gap-8 px-1 sm:px-3">
              <span className="font-mono text-[11px] text-faint tabular-nums w-6 shrink-0 group-hover:text-white/70 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display font-extrabold tracking-[-0.04em] text-[2.6rem] sm:text-[4.6rem] leading-none text-ink group-hover:text-white transition-[color,font-variation-settings] duration-300 [font-variation-settings:'wdth'_100] group-hover:[font-variation-settings:'wdth'_80]">
                {r.label}
              </span>
              <span
                className={`ml-auto hidden md:block text-[15px] text-faint group-hover:text-white/85 transition-colors truncate ${
                  r.copy ? "md:mr-24" : ""
                }`}
              >
                {r.handle}
              </span>
              <span
                aria-hidden
                className="text-accent text-2xl sm:text-3xl group-hover:text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                {r.external ? "↗" : "→"}
              </span>
            </span>
          </>
        );
        const cls =
          "group relative flex items-center overflow-hidden py-5 sm:py-6 border-b border-ink/90";
        return (
          <li key={r.label} className="relative">
            {r.external || r.href.startsWith("mailto:") ? (
              <a
                href={r.href}
                target={r.external ? "_blank" : undefined}
                rel={r.external ? "noreferrer" : undefined}
                className={cls}
              >
                {inner}
              </a>
            ) : (
              <Link href={r.href} className={cls}>
                {inner}
              </Link>
            )}
            {r.copy && (
              <button
                type="button"
                onClick={() => copy(r.copy!)}
                className="key absolute right-14 sm:right-20 top-1/2 -translate-y-1/2 hidden sm:inline-flex"
                aria-label="Copy email address"
              >
                <span className="key-legend">⌘C</span>
                <span className="key-label">{copied ? "Copied!" : "Copy"}</span>
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
