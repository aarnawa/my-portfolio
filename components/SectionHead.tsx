export default function SectionHead({
  id,
  children,
  aside,
}: {
  id: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-2 border-ink pt-3">
      <h2
        id={id}
        className="font-display font-bold tracking-[-0.03em] text-[1.65rem] sm:text-[2.1rem] leading-none"
      >
        {children}
      </h2>
      {aside && <div className="text-[14px] text-faint">{aside}</div>}
    </div>
  );
}
