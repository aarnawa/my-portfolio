import SectionHead from "@/components/SectionHead";

const bullets = [
  "Improved performance by 30–50% in critical areas by taking advantage of specialized CPU instructions.",
  "Extended the existing simulation engine with new physics capabilities, scaling it across hundreds of vehicles and multiple train systems without measurable performance degradation.",
  "Learned and applied rail dynamics and physics domain concepts to validate model accuracy, ensuring simulation output matched real-world vehicle behavior.",
  "Developed in Rust within a production, safety-critical simulation codebase, ramping into an unfamiliar language and domain to ship working features.",
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-6">
      <SectionHead id="experience-title">Experience</SectionHead>
      <div className="grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-10">
        <p className="pt-1 text-[14px] text-faint tabular-nums">May–Aug 2026</p>
        <div className="flex flex-col gap-1">
          <h3 className="font-display font-bold tracking-[-0.025em] text-[1.6rem] sm:text-[1.9rem] leading-tight">
            Software Engineering Intern
          </h3>
          <p className="text-[15.5px] text-dim">
            Progress Rail, a Caterpillar Company · Southlake, TX
          </p>
          <ul className="mt-4 flex max-w-[68ch] list-disc flex-col gap-2.5 pl-5 text-[15.5px] leading-relaxed text-[#35373b] marker:text-accent">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
