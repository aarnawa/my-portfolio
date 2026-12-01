import type { MDXComponents } from "mdx/types";

export const darkMdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      className="font-display font-extrabold tracking-[-0.02em] text-xl sm:text-2xl pt-6 text-cream"
      {...props}
    />
  ),
  p: (props) => (
    <p className="text-[15px] sm:text-base leading-relaxed text-cream/80" {...props} />
  ),
  ul: (props) => (
    <ul
      className="list-disc pl-5 flex flex-col gap-1.5 text-[15px] sm:text-base leading-relaxed text-cream/80 marker:text-gold"
      {...props}
    />
  ),
  li: (props) => <li {...props} />,
  strong: (props) => <strong className="font-semibold text-cream" {...props} />,
  code: (props) => (
    <code
      className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-[0.88em] text-gold"
      {...props}
    />
  ),
  a: (props) => (
    <a
      className="text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
      {...props}
    />
  ),
};
