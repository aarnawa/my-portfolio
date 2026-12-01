"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { PostCard } from "@/lib/blog";
import { formatDate } from "@/lib/format";

// The blog as a literal sliding window: the strip under the header is the
// array of posts, and the bracket is the window you're looking at.

const tones: Record<PostCard["cover"]["tone"], string> = {
  ink: "bg-ink text-white",
  red: "bg-accent text-white",
  paper: "bg-[#e7e8eb] text-ink",
  blush: "bg-[#f6d9d3] text-accent-deep",
};

// Tween scrollLeft by hand: smooth scrolling on a snap container is
// unreliable across browsers, so pause snapping while we glide.
function glideTo(
  track: HTMLElement,
  el: HTMLElement,
  tween: { current: number | null },
) {
  const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const max = track.scrollWidth - track.clientWidth;
  const to = Math.max(0, Math.min(max, el.offsetLeft - pad));
  if (tween.current !== null) cancelAnimationFrame(tween.current);
  tween.current = null;
  const from = track.scrollLeft;
  if (
    Math.abs(to - from) < 1 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    track.style.scrollSnapType = "";
    track.scrollLeft = to;
    return;
  }
  const start = performance.now();
  const duration = 480;
  track.style.scrollSnapType = "none";
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    track.scrollLeft = from + (to - from) * eased;
    if (t < 1) {
      tween.current = requestAnimationFrame(step);
    } else {
      tween.current = null;
      track.style.scrollSnapType = "";
    }
  };
  tween.current = requestAnimationFrame(step);
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <path
        d={dir === "left" ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BlogWindow({ posts }: { posts: PostCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [visible, setVisible] = useState<Set<number>>(() => new Set([0]));
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const tween = useRef<number | null>(null);

  const total = posts.length + 1; // the "all posts" card at the end

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = new Set(prev);
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.index);
            if (e.intersectionRatio >= 0.6) next.add(i);
            else next.delete(i);
          }
          return next;
        });
      },
      { root: track, threshold: [0, 0.6, 1] },
    );
    cardRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [posts.length]);

  const indices = [...visible].sort((a, b) => a - b);
  const lo = indices.length ? indices[0] : 0;
  const hi = indices.length ? indices[indices.length - 1] + 1 : 1;

  function scrollToIndex(i: number) {
    const track = trackRef.current;
    const el = cardRefs.current[Math.max(0, Math.min(total - 1, i))];
    if (track && el) glideTo(track, el, tween);
  }

  // Mouse drag to slide; touch and trackpads already scroll natively.
  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      track.style.scrollSnapType = "none";
      track.setPointerCapture(e.pointerId);
    }
    if (d.moved) track.scrollLeft = d.left - dx;
  }
  function endDrag() {
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track) return;
    if (d.moved) {
      track.style.scrollSnapType = "";
      // swallow the click that follows a drag
      const stop = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      track.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => track.removeEventListener("click", stop, true), 0);
    }
    drag.current = null;
  }

  if (posts.length === 0) {
    return (
      <section id="writing" aria-labelledby="writing-title" className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2
            id="writing-title"
            className="font-display font-extrabold tracking-[-0.035em] text-4xl sm:text-5xl"
          >
            Writing<span className="text-accent">.</span>
          </h2>
          <p className="font-mono text-[11px] text-faint tabular-nums">
            window = posts[0..0) of 0
          </p>
        </div>
        <div className="flex min-h-[200px] flex-col justify-between gap-8 rounded-[10px] border-2 border-dashed border-line p-6 sm:p-8">
          <code className="font-mono text-[1.05rem] sm:text-[1.2rem] text-faint">
            {"// nothing here yet"}
            <span className="caret ml-1 inline-block w-[0.55ch] h-[1.05em] align-[-0.15em] bg-current opacity-70" />
          </code>
          <p className="font-display font-extrabold tracking-[-0.03em] text-2xl sm:text-3xl leading-tight">
            First post is on its way<span className="text-accent">.</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="writing" aria-labelledby="writing-title" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2
            id="writing-title"
            className="font-display font-extrabold tracking-[-0.035em] text-4xl sm:text-5xl"
          >
            Writing<span className="text-accent">.</span>
          </h2>
          <p className="font-mono text-[11px] text-faint tabular-nums">
            window = posts[{lo}..{hi}) of {total}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* the array, with the window bracket sliding over it */}
          <div className="relative hidden sm:flex gap-1 py-2 px-1" aria-hidden>
            {Array.from({ length: total }, (_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => scrollToIndex(i)}
                className={`h-3.5 w-5 rounded-[3px] transition-colors ${
                  i >= lo && i < hi ? "bg-ink" : "bg-line hover:bg-whisper"
                }`}
              />
            ))}
            <span
              className="pointer-events-none absolute inset-y-0 rounded-[6px] border-2 border-accent transition-all duration-300 ease-out"
              style={{
                left: `calc(${lo} * 1.5rem)`,
                width: `calc(${hi - lo} * 1.5rem + 0.25rem)`,
              }}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="key min-w-0 flex-row items-center justify-center h-10 w-10 p-0"
              onClick={() => scrollToIndex(lo - 1)}
              disabled={lo === 0}
              aria-label="Previous posts"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              className="key min-w-0 flex-row items-center justify-center h-10 w-10 p-0"
              onClick={() => scrollToIndex(hi)}
              disabled={hi >= total}
              aria-label="Next posts"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="no-scrollbar relative -mx-5 sm:-mx-12 px-5 sm:px-12 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 sm:scroll-px-12 pb-6 pt-1 cursor-grab active:cursor-grabbing"
      >
        {posts.map((p, i) => (
          <article
            key={p.slug}
            data-index={i}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="snap-start shrink-0 w-[82%] sm:w-[340px] lg:w-[360px]"
          >
            <Link
              href={`/blog/${p.slug}`}
              draggable={false}
              className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-card shadow-card ring-1 ring-black/[0.04] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(20,21,24,0.35)]"
            >
              <div
                className={`relative flex aspect-[16/10] items-end p-5 ${tones[p.cover.tone]}`}
              >
                <span className="absolute left-5 top-4 font-mono text-[10.5px] tracking-[0.14em] opacity-70">
                  {String(i + 1).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}
                </span>
                <code className="font-mono text-[1.15rem] sm:text-[1.3rem] font-medium leading-tight tracking-tight transition-transform duration-300 group-hover:-translate-y-1">
                  {p.cover.glyph}
                  <span className="caret ml-0.5 inline-block w-[0.55ch] h-[1.05em] align-[-0.15em] bg-current opacity-80" />
                </code>
              </div>
              <div className="flex grow flex-col gap-2.5 p-5">
                <p className="font-mono text-[10.5px] tracking-wide text-faint tabular-nums">
                  {formatDate(p.date)} · {p.readingMinutes} min read
                </p>
                <h3 className="font-display font-bold tracking-[-0.02em] text-[1.3rem] leading-[1.15] group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="text-dim text-[14.5px] leading-relaxed line-clamp-3">
                  {p.summary}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-ground px-2.5 py-1 text-[11.5px] font-medium text-dim"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </article>
        ))}
        <article
          data-index={posts.length}
          ref={(el) => {
            cardRefs.current[posts.length] = el;
          }}
          className="snap-start shrink-0 w-[60%] sm:w-[240px]"
        >
          <Link
            href="/blog"
            draggable={false}
            className="group flex h-full min-h-[320px] flex-col justify-between rounded-[10px] border-2 border-dashed border-line p-5 transition-colors hover:border-accent"
          >
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-faint">
              EOF
            </span>
            <span className="font-display font-extrabold tracking-[-0.03em] text-[1.7rem] leading-none group-hover:text-accent transition-colors">
              All posts
              <span className="block pt-2 text-accent transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </span>
          </Link>
        </article>
      </div>
    </section>
  );
}
