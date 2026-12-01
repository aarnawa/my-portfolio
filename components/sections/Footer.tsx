import SectionHead from "@/components/SectionHead";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-6 pt-24 sm:pt-32">
      <SectionHead id="contact-title">Contact</SectionHead>
      <a
        href="mailto:aarnawakoirala@gmail.com"
        className="font-display font-extrabold tracking-[-0.035em] text-[1.45rem] sm:text-[2.4rem] leading-none text-ink hover:text-accent break-words transition-colors"
      >
        aarnawakoirala@gmail.com
      </a>
      <p className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-dim">
        <a
          href="https://github.com/aarnawa"
          className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          github.com/aarnawa
        </a>
        <a
          href="https://linkedin.com/in/aarnawa"
          className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          linkedin.com/in/aarnawa
        </a>
      </p>
      <p className="max-w-[90ch] text-[13px] leading-relaxed text-faint">
TypeScript, JavaScript, Java, Python, Rust, C, Swift, SQL · Spring,
        React, Flask, Node.js · PostgreSQL, Firestore, Redis · Docker,
        Kubernetes, GKE, AWS, Linux · PyTorch, Pandas, Tokio. B.S. Computer
        Science, Minor in Business, UT Austin, May 2027, GPA 3.94.
      </p>
    </footer>
  );
}
