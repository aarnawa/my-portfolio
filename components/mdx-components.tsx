import Image from "next/image";
import type { MDXComponents } from "mdx/types";

// A screenshot with a caption: <Shot src width height alt caption />
function Shot({
  src,
  width,
  height,
  alt,
  caption,
}: {
  src: string;
  width: `${number}`;
  height: `${number}`;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="flex flex-col gap-2.5 py-4">
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="(min-width: 768px) 720px, 100vw"
        className="h-auto w-full rounded-[18px]"
      />
      {caption && <figcaption className="text-[14px] text-dim">{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      className="font-display font-extrabold tracking-[-0.02em] text-xl sm:text-2xl pt-8 pb-1"
      {...props}
    />
  ),
  p: (props) => (
    <p className="text-[15px] sm:text-base leading-relaxed text-[#35373b]" {...props} />
  ),
  ul: (props) => (
    <ul
      className="list-disc pl-5 flex flex-col gap-1.5 text-[15px] sm:text-base leading-relaxed text-[#35373b]"
      {...props}
    />
  ),
  li: (props) => <li {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  code: (props) => (
    <code
      className="bg-ground rounded px-1.5 py-0.5 text-[0.9em] font-mono"
      {...props}
    />
  ),
  a: (props) => (
    <a className="text-accent hover:text-accent-deep font-medium" {...props} />
  ),
  blockquote: (props) => (
    <blockquote className="rounded-[18px] bg-card px-6 py-5" {...props} />
  ),
  Shot,
};
