import AdventSticker from "@/components/home/AdventSticker";

// Each letter drifts down and settles like a leaf, once, on load.
function Letters({ word, offset }: { word: string; offset: number }) {
  return (
    <span aria-hidden className="whitespace-nowrap">
      {[...word].map((ch, i) => (
        <span
          key={i}
          className="squish leaf-in"
          style={{ "--i": offset + i } as React.CSSProperties}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="pt-12 sm:pt-20 pb-24 sm:pb-32">
      <div className="[container-type:inline-size]">
        <h1
          aria-label="Aarnawa Koirala"
          className="whitespace-nowrap font-display font-extrabold leading-[0.84] tracking-[-0.055em] text-[15.3cqw] text-ink cursor-default -ml-[0.03em]"
        >
          <Letters word="Aarnawa" offset={0} />{" "}
          <Letters word="Koirala" offset={7} />
        </h1>
      </div>

      <div className="mt-10 sm:mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className="flex flex-col gap-1 text-[1.5rem] sm:text-[2.15rem] leading-[1.18] tracking-[-0.02em] text-ink [&>span]:[text-wrap:balance]">
            <span>I’m constantly building something new.</span>
            <span>Interested in healthcare technology and systems overall.</span>
            <span>Favorite language: Rust</span>
          </p>
          <p className="max-w-[56ch] text-[16px] leading-relaxed text-dim">
            <span className="font-semibold text-ink">Now:</span> just wrapped a
            summer writing production Rust at Progress Rail, a Caterpillar
            company. Studying computer science at UT Austin, graduating May
            2027.
          </p>
        </div>
        <AdventSticker />
      </div>
    </section>
  );
}
