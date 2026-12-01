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
        <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-6xl sm:text-8xl">
          Links
        </h1>
      </div>
      <div>
        <LinkRows />
      </div>
      <p className="max-w-[75ch] pt-10 text-[15px] leading-relaxed text-dim">
        I work mostly in Rust, TypeScript, Java, Python, C and Swift, with
        Spring, React, Flask and Node.js, on PostgreSQL, Firestore and Redis,
        and ship with Docker, Kubernetes and AWS.
      </p>
    </main>
  );
}
