import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Aarnawa Koirala.",
};

const PDF = "/Aarnawa_Koirala_Resume.pdf";

const facts = [
  {
    k: "Education",
    v: "B.S. Computer Science, Minor in Business, UT Austin · May 2027 · GPA 3.94",
  },
  { k: "Recent", v: "Software Engineering Intern, Progress Rail (Caterpillar) · Summer 2026" },
  { k: "Languages", v: "TypeScript, JavaScript, Java, Python, Rust, C, Swift, SQL, HTML/CSS" },
  { k: "Frameworks", v: "Spring, React, Flask, Node.js" },
  { k: "Databases", v: "PostgreSQL, Firestore, Redis" },
  {
    k: "Tools",
    v: "Docker, Kubernetes, GKE, AWS, Postman, Linux, Git, Claude Code, GitHub Copilot, Jira",
  },
  { k: "Libraries", v: "Pandas, NumPy, PyTorch, SQLAlchemy, Tokio" },
  {
    k: "Coursework",
    v: "Software Engineering, Data Structures, Algorithms, Cloud Native Computing, Machine Learning",
  },
];

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-12 pt-6 sm:pt-10 pb-16 sm:pb-22">
      <Nav />
      <div className="grid gap-10 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-14">
        <aside className="flex flex-col gap-8 lg:sticky lg:top-10 lg:self-start">
          <div className="flex flex-col gap-4">
            <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-6xl sm:text-7xl">
              Resume
            </h1>
            <p className="text-dim text-lg leading-relaxed">
              One page. The short version is below; the PDF has the rest.
            </p>
          </div>
          <dl className="flex flex-col border-t-2 border-ink">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1 border-b border-line py-3.5">
                <dt className="text-[13px] text-faint">
                  {f.k}
                </dt>
                <dd className="text-[15px] leading-snug text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex gap-3">
            <a href={PDF} download className="key key--red">
              <span className="key-legend">↓</span>
              <span className="key-label">Download PDF</span>
            </a>
            <a href={PDF} target="_blank" rel="noreferrer" className="key">
              <span className="key-legend">↗</span>
              <span className="key-label">Open in tab</span>
            </a>
          </div>
        </aside>

        <div>
          <div className="relative rounded-[6px] bg-white p-2 shadow-[0_1px_2px_rgba(20,21,24,0.06),0_30px_60px_-30px_rgba(20,21,24,0.35)] ring-1 ring-black/[0.05] lg:rotate-[0.6deg] transition-transform duration-500 hover:rotate-0">
            <object
              data={`${PDF}#view=FitH&toolbar=0`}
              type="application/pdf"
              aria-label="Resume PDF"
              className="block h-[78vh] min-h-[560px] w-full rounded-[3px] bg-ground"
            >
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="text-dim">Your browser can&apos;t show the PDF inline.</p>
                <a href={PDF} className="key key--red">
                  <span className="key-legend">↓</span>
                  <span className="key-label">Download it instead</span>
                </a>
              </div>
            </object>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
