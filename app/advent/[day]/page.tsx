import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import Nav from "@/components/Nav";
import Countdown from "@/components/advent/Countdown";
import Snowfall from "@/components/advent/Snowfall";
import { darkMdxComponents } from "@/components/advent/mdx-dark";
import {
  ADVENT_DAYS,
  ADVENT_TZ_LABEL,
  ADVENT_YEAR,
  getAdventDay,
  isUnlocked,
  parseDay,
  resolveClock,
} from "@/lib/advent";

export async function generateMetadata({
  params,
}: PageProps<"/advent/[day]">): Promise<Metadata> {
  const { day } = await params;
  const n = parseDay(day);
  return n ? { title: `Advent · Day ${n}` } : {};
}

function KeyLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="key">
      <span className="key-legend">↗</span>
      <span className="key-label">{children}</span>
    </a>
  );
}

export default async function AdventDayPage({
  params,
  searchParams,
}: PageProps<"/advent/[day]">) {
  await connection();
  const [{ day: raw }, { asOf }] = await Promise.all([params, searchParams]);
  const day = parseDay(raw);
  if (!day) notFound();

  const { now, offsetMs } = resolveClock(asOf);
  const view = getAdventDay(day, now);
  const keep = typeof asOf === "string" && process.env.NODE_ENV === "development"
    ? `?asOf=${asOf}`
    : "";

  const prev = day > 1 ? day - 1 : null;
  const next = day < ADVENT_DAYS && isUnlocked(day + 1, now) ? day + 1 : null;
  const date = new Date(Date.UTC(ADVENT_YEAR, 11, day)).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="advent-sky tone-dark relative min-h-screen w-full overflow-x-clip text-cream">
      <Snowfall />
      <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-24">
        <Nav tone="dark" />
        <Link
          href={`/advent${keep}`}
          className="mt-12 inline-block text-[14px] text-cream/60 underline decoration-cream/25 underline-offset-4 hover:text-gold hover:decoration-gold"
        >
          the calendar
        </Link>

        <article className="grid gap-10 pt-8 lg:grid-cols-[auto_1fr] lg:gap-16">
          <div
            aria-hidden
            className="font-display font-extrabold leading-[0.78] tracking-[-0.06em] text-[11rem] sm:text-[16rem] [font-variation-settings:'wdth'_75] text-berry select-none"
          >
            {day}
          </div>

          <div className="flex flex-col gap-5 max-w-[680px] lg:pt-4">
            <p className="text-[15px] text-cream/55">
              Day {day} · {date}
            </p>

            {view.state === "locked" ? (
              <>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-5xl sm:text-6xl leading-none">
                  No peeking
                </h1>
                <p className="text-[1.35rem] leading-snug text-cream/80">
                  This door opens at midnight {ADVENT_TZ_LABEL} on December {day}.
                </p>
                <p className="font-mono text-3xl text-gold">
                  <Countdown target={view.unlocksAt} offsetMs={offsetMs} />
                </p>
              </>
            ) : view.entry ? (
              <>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-5xl sm:text-6xl leading-[0.98]">
                  {view.entry.title}
                </h1>
                <p className="text-[1.35rem] leading-snug text-cream/85">
                  {view.entry.blurb}
                </p>
                {view.entry.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5">
                    {view.entry.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-cream/20 px-2.5 py-1 text-[12px] font-medium text-cream/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {(view.entry.demo || view.entry.repo || view.entry.repoSoon || view.entry.post) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {view.entry.demo && <KeyLink href={view.entry.demo}>Try it</KeyLink>}
                    {view.entry.post && (
                      <Link href={`/blog/${view.entry.post}`} className="key">
                        <span className="key-legend">¶</span>
                        <span className="key-label">Read the post</span>
                      </Link>
                    )}
                    {view.entry.repo ? (
                      <KeyLink href={view.entry.repo}>Source</KeyLink>
                    ) : (
                      view.entry.repoSoon && (
                        <span className="key pointer-events-none opacity-60">
                          <span className="key-legend">…</span>
                          <span className="key-label">Source soon</span>
                        </span>
                      )
                    )}
                  </div>
                )}
                {view.entry.body && (
                  <div className="flex flex-col gap-4 border-t border-cream/15 pt-6 mt-2">
                    <MDXRemote source={view.entry.body} components={darkMdxComponents} />
                  </div>
                )}
              </>
            ) : (
              <>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-5xl sm:text-6xl leading-none">
                  Still in the oven
                </h1>
                <p className="text-[1.35rem] leading-snug text-cream/80">
                  Today&apos;s build isn&apos;t behind the door yet. Check back
                  tonight.
                </p>
              </>
            )}

            <nav
              aria-label="Other days"
              className="mt-8 flex items-center justify-between border-t border-cream/15 pt-6 text-[14px]"
            >
              {prev ? (
                <Link href={`/advent/${prev}${keep}`} className="text-cream/60 hover:text-gold">
                  day {prev}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/advent/${next}${keep}`} className="text-cream/60 hover:text-gold">
                  day {next}
                </Link>
              ) : (
                <span className="text-cream/30">
                  {day < ADVENT_DAYS ? `day ${day + 1} is locked` : "that's all 25"}
                </span>
              )}
            </nav>
          </div>
        </article>
      </main>
    </div>
  );
}
