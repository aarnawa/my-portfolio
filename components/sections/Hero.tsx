import AdventSticker from "@/components/home/AdventSticker";
import HeapToy from "@/components/home/HeapToy";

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
    <section className="flex flex-col gap-12 sm:gap-14 pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex flex-col gap-6 max-w-[760px]">
          <p className="rise font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-faint">
            Systems software · Rust &amp; C · UT Austin ’27
          </p>
          <h1
            aria-label="Aarnawa Koirala"
            className="rise font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[3.6rem] sm:text-[6.6rem] lg:text-[7.4rem] cursor-default [animation-delay:80ms]"
          >
            <Squishy word="Aarnawa" />
            <br />
            <Squishy word="Koirala" />
            <span aria-hidden className="text-accent">
              .
            </span>
          </h1>
          <p className="rise text-dim text-lg sm:text-2xl leading-[1.45] max-w-[640px] [animation-delay:160ms]">
            I build systems software in Rust and C: kernels, allocators, and
            simulation engines where the numbers have to hold up.
          </p>
          <div className="rise flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5 [animation-delay:240ms]">
            <span className="bg-ink text-white font-mono text-[10.5px] font-medium tracking-[0.14em] px-2.5 py-1.5 rounded-full self-start shrink-0">
              NOW
            </span>
            <p className="text-dim text-[15px] sm:text-base leading-normal">
              Just wrapped a summer writing production Rust at{" "}
              <strong className="font-semibold text-ink">Progress Rail</strong>,
              a Caterpillar Company.
            </p>
          </div>
        </div>
        <div className="rise [animation-delay:320ms]">
          <AdventSticker />
        </div>
      </div>
      <div className="rise [animation-delay:400ms]">
        <HeapToy />
      </div>
    </section>
  );
}
