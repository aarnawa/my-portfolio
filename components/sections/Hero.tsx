import AdventSticker from "@/components/home/AdventSticker";
import { builtOn } from "@/lib/format";

function Squishy({ word }: { word: string }) {
  return (
    <span aria-hidden className="whitespace-nowrap">
      {[...word].map((ch, i) => (
        <span key={i} className="squish">
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="pt-10 sm:pt-16 pb-20 sm:pb-28">
      <div className="[container-type:inline-size]">
        <h1
          aria-label="Aarnawa Koirala"
          className="font-display font-extrabold leading-[0.84] tracking-[-0.055em] text-[26.8cqw] sm:text-[15.3cqw] cursor-default -ml-[0.03em]"
        >
          <span className="block sm:inline">
            <Squishy word="Aarnawa" />
          </span>{" "}
          <span className="block sm:inline">
            <Squishy word="Koirala" />
          </span>
        </h1>
      </div>

      <div className="mt-6 sm:mt-8 grid gap-10 border-t-2 border-ink pt-6 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className="flex flex-col gap-1 text-[1.5rem] sm:text-[2.15rem] leading-[1.18] tracking-[-0.02em] text-ink [&>span]:[text-wrap:balance]">
            <span>I’m constantly building something new.</span>
            <span>Interested in healthcare technology and systems overall.</span>
            <span>
              Favorite language: Rust
            </span>
          </p>
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-dim">
            <span className="font-semibold text-ink">Now:</span> just wrapped a
            summer writing production Rust at Progress Rail, a Caterpillar
            company.
          </p>
        </div>
        <AdventSticker />
      </div>

      <p className="mt-10 sm:mt-14 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-[11px] text-faint">
        <span>UT Austin, Computer Science, class of 2027</span>
        <span>last edited {builtOn}</span>
      </p>
    </section>
  );
}
