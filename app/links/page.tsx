import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LinkRows from "@/components/links/LinkRows";

export const metadata: Metadata = {
  title: "Links",
  description: "Where to find Aarnawa Koirala.",
};

export default function LinksPage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <Nav />
      <div className="flex flex-col gap-4 pt-14 pb-10 sm:pt-20 sm:pb-14">
        <p className="rise font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-faint">
          Everywhere else
        </p>
        <h1 className="rise font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-6xl sm:text-8xl [animation-delay:80ms]">
          Links<span className="text-accent">.</span>
        </h1>
      </div>
      <div className="rise [animation-delay:160ms]">
        <LinkRows />
      </div>
      <p className="pt-10 text-[13px] text-faint">
        Rust · C · Java · Python · JavaScript · React · Flask · Spring ·
        PostgreSQL · Docker · AWS · B.S. Computer Science, UT Austin, May 2027
      </p>
    </main>
  );
}
