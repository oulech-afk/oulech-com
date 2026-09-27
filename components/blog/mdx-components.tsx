import Image from "next/image";
import Link from "next/link";
import { resolvePublicAsset } from "@/lib/blog";
import type { MDXComponents } from "mdx/types";
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";

function isStandaloneImageParagraph(children: ReactNode) {
  const meaningfulChildren = Children.toArray(children).filter(
    (child) => !(typeof child === "string" && child.trim() === ""),
  );

  if (meaningfulChildren.length !== 1 || !isValidElement(meaningfulChildren[0])) {
    return false;
  }

  const child = meaningfulChildren[0] as ReactElement;

  return child.type === MdxImage || child.type === "img";
}

function MdxParagraph({ children }: ComponentPropsWithoutRef<"p">) {
  if (isStandaloneImageParagraph(children)) {
    return <>{children}</>;
  }

  return (
    <p className="my-6 text-[1.0625rem] leading-[1.8] text-[#444444] sm:text-lg sm:leading-[1.85]">
      {children}
    </p>
  );
}

function MdxLink({ href, children }: ComponentPropsWithoutRef<"a">) {
  const isExternal = href?.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[#e87517] underline decoration-[#e87517]/30 underline-offset-4 transition-colors hover:decoration-[#e87517]"
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href ?? "#"}
      className="font-medium text-[#e87517] underline decoration-[#e87517]/30 underline-offset-4 transition-colors hover:decoration-[#e87517]"
    >
      {children}
    </Link>
  );
}

function MdxImage({
  src,
  alt,
  title,
}: ComponentPropsWithoutRef<"img">) {
  if (!src || typeof src !== "string") {
    return null;
  }

  const isExternal =
    src.startsWith("http://") || src.startsWith("https://");
  const resolved = isExternal ? src : resolvePublicAsset(src);

  if (!resolved) {
    return null;
  }

  return (
    <figure className="my-8">
      <span className="block max-w-full overflow-hidden rounded-lg">
        {isExternal ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resolved}
            alt={alt ?? ""}
            className="h-auto w-full max-w-full"
          />
        ) : (
          <Image
            src={resolved}
            alt={alt ?? ""}
            width={1200}
            height={675}
            sizes="(max-width: 768px) 100vw, 42rem"
            className="h-auto w-full max-w-full"
          />
        )}
      </span>
      {title ? (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-[#999999]">
          {title}
        </figcaption>
      ) : null}
    </figure>
  );
}

function YouTubeEmbed({
  id,
  title = "Vidéo YouTube",
}: {
  id: string;
  title?: string;
}) {
  return (
    <figure className="my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg">
        <iframe
          src={`https://www.youtube.com/embed/${id}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </figure>
  );
}

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h2 className="mt-12 text-2xl font-black tracking-tight text-[#333333] first:mt-0 sm:mt-14 sm:text-[1.75rem]">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h3 className="mt-12 text-xl font-black tracking-tight text-[#333333] sm:text-2xl">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="mt-10 text-lg font-bold tracking-tight text-[#333333] sm:text-xl">
      {children}
    </h4>
  ),
  p: MdxParagraph,
  a: MdxLink,
  ul: ({ children }) => (
    <ul className="my-6 list-disc space-y-2 pl-6 marker:text-[#e87517]/70">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-6 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-[#333333]">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="pl-1 leading-8 text-[#444444]">{children}</li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-8 border-l-2 border-[#e87517]/35 pl-6 text-lg leading-8 text-[#555555] italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-12 border-0 border-t border-[#ececec]" />,
  pre: ({ children }) => (
    <pre className="my-8 overflow-x-auto rounded-lg border border-[#ececec] bg-[#fafafa] p-4 font-mono text-sm leading-7 text-[#333333] sm:p-5">
      {children}
    </pre>
  ),
  code: ({ children, className }) => {
    if (className) {
      return <code className={className}>{children}</code>;
    }

    return (
      <code className="rounded-md bg-[#f5f5f5] px-1.5 py-0.5 font-mono text-[0.9em] text-[#333333]">
        {children}
      </code>
    );
  },
  table: ({ children }) => (
    <div className="my-8 -mx-1 overflow-x-auto px-1 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-[#d9d9d9]">{children}</thead>
  ),
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-[#ececec] last:border-0">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#333333]">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 leading-7 text-[#444444]">{children}</td>
  ),
  figure: ({ children }) => <figure className="my-8">{children}</figure>,
  figcaption: ({ children }) => (
    <figcaption className="mt-3 text-center text-sm leading-relaxed text-[#999999]">
      {children}
    </figcaption>
  ),
  img: MdxImage,
  YouTubeEmbed,
};
