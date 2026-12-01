// Section titles sit under a thick deep-blue bar, in the accent colour and
// much larger than anything inside the section, so they read as chapter
// breaks rather than another item. Pass `collapse` to make the title a
// toggle for the whole section.
export default function SectionHead({
  id,
  children,
  aside,
  count,
  collapse,
}: {
  id: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
  count?: number;
  collapse?: { open: boolean; onToggle: () => void; controls: string };
}) {
  const title = (
    <>
      {children}
      {count !== undefined && (
        <span className="pt-[0.14em] font-sans text-[16px] font-semibold tracking-normal text-accent/70 tabular-nums">
          {count}
        </span>
      )}
    </>
  );

  return (
    <div className="flex flex-col gap-5 pb-8 sm:pb-10">
      <div aria-hidden className="h-[6px] w-full rounded-full bg-accent" />
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2
          id={id}
          className="font-display font-extrabold tracking-[-0.05em] text-[3.4rem] sm:text-[6rem] leading-[0.85] text-accent"
        >
          {collapse ? (
            <button
              type="button"
              onClick={collapse.onToggle}
              aria-expanded={collapse.open}
              aria-controls={collapse.controls}
              className="group flex cursor-pointer items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
            >
              {title}
              <span
                aria-hidden
                className="relative mt-[0.2em] ml-1 inline-block h-[0.36em] w-[0.36em] shrink-0 self-start"
              >
                <span className="absolute left-0 top-1/2 h-[0.07em] w-full -translate-y-1/2 rounded-full bg-current" />
                <span
                  className={`absolute left-1/2 top-0 h-full w-[0.07em] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ${
                    collapse.open ? "scale-y-0" : "scale-y-100"
                  }`}
                />
              </span>
            </button>
          ) : (
            <span className="flex items-start gap-3">{title}</span>
          )}
        </h2>
        {aside && <div className="pb-1.5 text-[15px] text-ink">{aside}</div>}
      </div>
    </div>
  );
}
