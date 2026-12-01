import SectionHead from "@/components/SectionHead";

const bullets = [
  "Redesigned core calculation logic to improve simulation accuracy, adding the capability to simulate slowed, reversed, and stopped vehicles, scaling to hundreds of concurrent vehicles with under 5% performance overhead.",
  "Shipped production features in a safety-critical Rust codebase, powering model training, batch simulation, and QA workflows used across engineering teams.",
  "Optimized performance-critical simulation code using intrinsics, reducing CPU runtimes by 30–⁠50% and accelerating model training and developer iteration cycles.",
  "Wrote unit and integration tests with 95% coverage by Cargo standard, validating new features against real-world data within 1% tolerance.",
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-6">
      <SectionHead id="experience-title">Experience</SectionHead>
      <div className="grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-10">
        <p className="pt-1 text-[14px] text-faint tabular-nums">May–Aug 2026</p>
        <div className="flex flex-col gap-1">
          <h3 className="font-display font-bold tracking-[-0.025em] text-[1.45rem] sm:text-[1.8rem] leading-tight">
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
          <p className="mt-4 text-[14px] font-semibold text-accent-deep">
            Rust, intrinsics · 30–⁠50% less CPU time · under 5% overhead · 95% test coverage
          </p>
        </div>
      </div>
    </section>
  );
}
