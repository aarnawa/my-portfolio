// Section titles sit under a heavy rule and are always larger than the
// item titles below them.
export default function SectionHead({
  id,
  children,
  aside,
  count,
}: {
  id: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
  count?: number;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t-2 border-ink pt-4 pb-3">
      <h2
        id={id}
        className="flex items-start gap-2 font-display font-extrabold tracking-[-0.045em] text-[2.7rem] sm:text-[3.8rem] leading-[0.9] text-ink"
      >
        {children}
        {count !== undefined && (
          <span className="pt-[0.12em] font-sans text-[15px] font-medium tracking-normal text-faint tabular-nums">
            {count}
          </span>
        )}
      </h2>
      {aside && <div className="pb-1 text-[14px] text-faint">{aside}</div>}
    </div>
  );
}
