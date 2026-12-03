import SectionHead from "@/components/SectionHead";

const TALOS = "https://www.progressrail.com/en/segments/rail-technology/talos";

const stats = [
  { n: "30–⁠50%", label: "less CPU time in the hot simulation paths" },
  { n: "<5%", label: "overhead at hundreds of concurrent vehicles" },
  { n: "95%", label: "unit and integration test coverage" },
  { n: "1%", label: "tolerance against real-world train data" },
];

// A train on a track that cruises, slows, stops, backs up and goes again:
// the cases the simulator learned to handle.
function Track() {
  return (
    <svg
      viewBox="0 0 600 70"
      className="w-full overflow-visible"
      role="img"
      aria-label="A train that cruises, slows, stops, reverses and moves on"
    >
      <line x1="0" y1="52" x2="600" y2="52" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
      <line x1="0" y1="60" x2="600" y2="60" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
      {Array.from({ length: 31 }, (_, i) => (
        <line
          key={i}
          x1={i * 20}
          y1="48"
          x2={i * 20}
          y2="64"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="3"
        />
      ))}
      <g className="train-run">
        <rect x="0" y="22" width="44" height="24" rx="5" fill="#ede8f5" />
        <rect x="6" y="27" width="12" height="8" rx="2" fill="#3d52a0" />
        <rect x="48" y="26" width="34" height="20" rx="4" fill="#adbbda" />
        <rect x="86" y="26" width="34" height="20" rx="4" fill="#adbbda" />
        {[10, 34, 58, 72, 96, 110].map((cx) => (
          <circle key={cx} cx={cx} cy="48" r="4" fill="#1c2452" />
        ))}
      </g>
    </svg>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <SectionHead id="experience-title">Experience</SectionHead>

      <article className="overflow-hidden rounded-[28px] bg-accent text-[#ede8f5]">
        <div className="grid gap-10 px-6 pt-8 pb-6 sm:px-12 sm:pt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="w-fit rounded-[14px] bg-[#ede8f5] px-4 py-2.5 font-display font-extrabold tracking-[-0.035em] text-[1.7rem] sm:text-[2.6rem] lg:text-[2.15rem] xl:text-[2.3rem] leading-[1.02] text-ink">
                Software Engineering Intern
              </h3>
              <p className="text-[16px] sm:text-[17px] text-[#d3dbf0]">
                Progress Rail, a Caterpillar company. Southlake, Texas, May to
                August 2026.
              </p>
            </div>
            <p className="pt-2 font-display font-extrabold tracking-[-0.05em] text-[4rem] sm:text-[6.5rem] leading-[0.8]">
              Talos
            </p>
            <p className="max-w-[46ch] text-[19px] sm:text-[21px] leading-snug">
              Progress Rail&apos;s AI train automation system. It drives the
              throttle and dynamic brakes, learning from how locomotive
              engineers run a route.
            </p>
            <p className="max-w-[56ch] text-[16.5px] leading-relaxed text-[#d3dbf0]">
              As part of the team building it, I worked on a significant piece:
              the safety-critical Rust simulation that feeds model training,
              batch simulation and QA across engineering. I rebuilt its core calculation logic so it can simulate slowed,
              reversed and stopped vehicles, scaling to hundreds at once, then
              sped up the hot-loop code with intrinsics.
            </p>
            <a
              href={TALOS}
              target="_blank"
              rel="noreferrer"
              className="w-fit font-semibold underline decoration-2 underline-offset-[5px] decoration-[#ede8f5]/40 hover:decoration-[#ede8f5]"
            >
              See Talos at Progress Rail
            </a>
          </div>

          <dl className="grid grid-cols-2 gap-3 self-start">
            {stats.map((s) => (
              <div
                key={s.n}
                className="flex flex-col gap-2 rounded-[18px] bg-[#ede8f5]/10 p-5 sm:p-6"
              >
                <dt className="font-display font-extrabold tracking-[-0.04em] text-[2.4rem] sm:text-[3.2rem] leading-none tabular-nums">
                  {s.n}
                </dt>
                <dd className="text-[14.5px] leading-snug text-[#d3dbf0]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="px-6 pb-8 pt-4 text-[#adbbda] sm:px-12 sm:pb-10">
          <Track />
        </div>
      </article>
    </section>
  );
}
