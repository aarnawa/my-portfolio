"use client";

import { useEffect, useReducer, useRef } from "react";

// A tiny heap you can play with: hover to malloc, click a block to free it.
// Free neighbours coalesce into one block, the same trick as the allocator
// project. Each cell is 16 bytes, so every address is 16-byte aligned.

type Block = { id: number; start: number; size: number; expires: number };
type Flash = { start: number; size: number; key: number } | null;

type State = {
  cells: number;
  blocks: Block[];
  nextId: number;
  log: string;
  flash: Flash;
  served: number;
  coalesced: number;
};

type Action =
  | { type: "resize"; cells: number }
  | { type: "malloc"; index: number; size: number; expires: number }
  | { type: "free"; id: number }
  | { type: "expire"; now: number };

const CELL_BYTES = 16;
const BASE = 0x4000;

const addr = (cell: number) => `0x${(BASE + cell * CELL_BYTES).toString(16)}`;

function freeRunAt(blocks: Block[], cells: number, index: number) {
  if (blocks.some((b) => index >= b.start && index < b.start + b.size)) {
    return null;
  }
  let start = 0;
  let end = cells;
  for (const b of blocks) {
    const bEnd = b.start + b.size;
    if (bEnd <= index && bEnd > start) start = bEnd;
    if (b.start > index && b.start < end) end = b.start;
  }
  return { start, size: end - start };
}

function release(state: State, victims: Block[]): State {
  if (victims.length === 0) return state;
  const ids = new Set(victims.map((v) => v.id));
  const blocks = state.blocks.filter((b) => !ids.has(b.id));
  // Report the most recent free: which neighbours it merged with.
  const v = victims[victims.length - 1];
  const run = freeRunAt(blocks, state.cells, v.start)!;
  const merged =
    (run.start < v.start ? 1 : 0) + (run.start + run.size > v.start + v.size ? 1 : 0);
  return {
    ...state,
    blocks,
    log:
      merged > 0
        ? `free(${addr(v.start)}) → coalesced ${merged + 1} blocks into 1`
        : `free(${addr(v.start)})`,
    flash: { ...run, key: v.id },
    coalesced: state.coalesced + merged,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "resize": {
      if (action.cells === state.cells) return state;
      return {
        ...state,
        cells: action.cells,
        blocks: state.blocks.filter((b) => b.start + b.size <= action.cells),
      };
    }
    case "malloc": {
      const run = freeRunAt(state.blocks, state.cells, action.index);
      if (!run || run.size < 2) return state;
      const size = Math.min(action.size, run.size);
      const start = Math.min(
        Math.max(action.index, run.start),
        run.start + run.size - size,
      );
      const block = { id: state.nextId, start, size, expires: action.expires };
      return {
        ...state,
        blocks: [...state.blocks, block],
        nextId: state.nextId + 1,
        log: `malloc(${size * CELL_BYTES}) → ${addr(start)}`,
        served: state.served + 1,
      };
    }
    case "free": {
      const victim = state.blocks.find((b) => b.id === action.id);
      return victim ? release(state, [victim]) : state;
    }
    case "expire": {
      return release(
        state,
        state.blocks.filter((b) => b.expires <= action.now),
      );
    }
  }
}

const initial: State = {
  cells: 48,
  blocks: [],
  nextId: 1,
  log: "heap ready · 0 bytes in use",
  flash: null,
  served: 0,
  coalesced: 0,
};

const rand = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));

export default function HeapToy() {
  const [state, dispatch] = useReducer(reducer, initial);
  const barRef = useRef<HTMLDivElement>(null);
  const lastMalloc = useRef({ at: 0, index: -1 });
  const lastPointer = useRef(0);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  });

  // Fit the number of cells to the width of the bar.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const cells = Math.max(20, Math.min(64, Math.round(w / 19)));
      dispatch({ type: "resize", cells });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Clock: expire blocks, and keep the heap busy when nobody is playing.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastAuto = 0;
    const id = window.setInterval(() => {
      const now = Date.now();
      dispatch({ type: "expire", now });
      if (reduced || now - lastPointer.current < 2500 || now - lastAuto < 650) {
        return;
      }
      lastAuto = now;
      const { cells, blocks } = stateRef.current;
      const used = blocks.reduce((n, b) => n + b.size, 0);
      if (used / cells > 0.55) return;
      dispatch({
        type: "malloc",
        index: rand(0, cells - 1),
        size: rand(2, 6),
        expires: now + rand(2200, 5200),
      });
    }, 120);
    return () => window.clearInterval(id);
  }, []);

  function indexAt(clientX: number) {
    const rect = barRef.current!.getBoundingClientRect();
    const t = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(state.cells - 1, Math.floor(t * state.cells)));
  }

  function onPointerMove(e: React.PointerEvent) {
    const now = Date.now();
    lastPointer.current = now;
    const index = indexAt(e.clientX);
    const last = lastMalloc.current;
    if (index === last.index || now - last.at < 90) return;
    lastMalloc.current = { at: now, index };
    dispatch({
      type: "malloc",
      index,
      size: rand(2, 6),
      expires: now + rand(1600, 4200),
    });
  }

  // Lay the heap out as runs: allocated blocks, and the free space between them.
  const sorted = [...state.blocks].sort((a, b) => a.start - b.start);
  const runs: { start: number; size: number; block: Block | null }[] = [];
  let cursor = 0;
  for (const b of sorted) {
    if (b.start > cursor) runs.push({ start: cursor, size: b.start - cursor, block: null });
    runs.push({ start: b.start, size: b.size, block: b });
    cursor = b.start + b.size;
  }
  if (cursor < state.cells) {
    runs.push({ start: cursor, size: state.cells - cursor, block: null });
  }
  const used = state.blocks.reduce((n, b) => n + b.size, 0);
  const pct = Math.round((used / state.cells) * 100);

  return (
    <section aria-label="Interactive heap" className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-4 font-mono text-[11px]">
        <span className="flex items-baseline gap-3">
          <span className="font-bold tracking-[0.14em] text-ink">HEAP</span>
          <span className="text-whisper font-sans italic text-[13px]">
            hover to malloc, click a block to free it
          </span>
        </span>
        <span className="text-faint tabular-nums hidden sm:inline">
          {state.cells * CELL_BYTES} bytes · 16-byte aligned
        </span>
      </div>
      <div
        ref={barRef}
        onPointerMove={onPointerMove}
        className="flex h-11 sm:h-12 touch-pan-y select-none"
        role="group"
        aria-label={`A heap of ${state.cells} cells, ${pct}% allocated`}
      >
        {runs.map((r) =>
          r.block ? (
            <button
              type="button"
              key={`b${r.block.id}`}
              onClick={() => dispatch({ type: "free", id: r.block!.id })}
              aria-label={`Free block at ${addr(r.start)}`}
              style={{ flex: `${r.size} 1 0%` }}
              className="heap-block group relative mx-[1.5px] overflow-hidden rounded-[4px] bg-ink hover:bg-accent-deep cursor-pointer"
            >
              <span className="absolute inset-y-0 left-0 w-[4px] bg-accent group-hover:bg-white/80" />
              {r.size >= 3 && (
                <span className="absolute bottom-1 right-1.5 font-mono text-[9.5px] text-white/55">
                  {r.size * CELL_BYTES}B
                </span>
              )}
            </button>
          ) : (
            <span
              key={`f${r.start}-${r.size}-${
                state.flash &&
                state.flash.start === r.start &&
                state.flash.size === r.size
                  ? state.flash.key
                  : 0
              }`}
              style={{
                flex: `${r.size} 1 0%`,
                backgroundImage:
                  "linear-gradient(90deg, transparent calc(100% - 1px), #e4e5e8 calc(100% - 1px))",
                backgroundSize: `${100 / r.size}% 100%`,
              }}
              className={`mx-[1.5px] rounded-[4px] border border-line ${
                state.flash &&
                state.flash.start === r.start &&
                state.flash.size === r.size
                  ? "heap-flash"
                  : ""
              }`}
            />
          ),
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] tabular-nums">
        <span className="text-ink truncate">
          <span className="text-accent">›</span> {state.log}
        </span>
        <span className="text-faint shrink-0">
          used {pct}% <span className="hidden sm:inline">· served {state.served} · merged {state.coalesced}</span>
        </span>
      </div>
    </section>
  );
}
