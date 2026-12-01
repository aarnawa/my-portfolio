// The page ends on a navy band, the one place the lavender flips.
export default function Footer() {
  return (
    <footer className="mt-28 sm:mt-36 -mb-16 sm:-mb-22 mx-[calc(50%-50vw)] bg-ink text-ground">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-7 px-5 py-16 sm:px-12 sm:py-24">
        <h2
          id="contact-title"
          className="font-display font-extrabold tracking-[-0.045em] text-[3rem] sm:text-[4.6rem] leading-[0.88]"
        >
          Say hi
        </h2>
        <a
          href="mailto:aarnawakoirala@gmail.com"
          className="w-fit font-display font-bold tracking-[-0.03em] text-[1.45rem] sm:text-[2.4rem] leading-none text-card underline decoration-2 underline-offset-[8px] decoration-ground/40 hover:decoration-ground break-words"
        >
          aarnawakoirala@gmail.com
        </a>
        <p className="flex flex-wrap gap-x-6 gap-y-1 text-[16px]">
          <a
            href="https://github.com/aarnawa"
            className="underline decoration-ground/40 underline-offset-4 hover:decoration-ground"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/aarnawa"
            className="underline decoration-ground/40 underline-offset-4 hover:decoration-ground"
          >
            LinkedIn
          </a>
          <a
            href="/resume"
            className="underline decoration-ground/40 underline-offset-4 hover:decoration-ground"
          >
            Resume
          </a>
        </p>
        <p className="max-w-[75ch] pt-4 text-[14px] leading-relaxed text-card/75">
          I work mostly in Rust, TypeScript, Java, Python, C and Swift, with
          Spring, React, Flask and Node.js, on PostgreSQL, Firestore and Redis,
          and ship with Docker, Kubernetes and AWS. Computer Science with a
          Business minor at UT Austin, May 2027.
        </p>
      </div>
    </footer>
  );
}
