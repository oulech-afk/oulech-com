import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type BlogPost } from "@/lib/blog";

type FeaturedPostCardProps = Pick<
  BlogPost,
  | "slug"
  | "pillar"
  | "category"
  | "title"
  | "description"
  | "date"
  | "readingTime"
  | "image"
>;

export default function FeaturedPostCard({
  slug,
  pillar,
  category,
  title,
  description,
  date,
  readingTime,
  image,
}: FeaturedPostCardProps) {
  const arrow = (
    <span
      aria-hidden="true"
      className="mt-1 shrink-0 text-base text-[#cccccc] transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-[#e87517] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:mt-0"
    >
      →
    </span>
  );

  const articleText = (
    <div className="min-w-0 flex-1">
      <div className="mb-5">
        {pillar ? (
          <>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e87517]">
              {pillar}
            </p>
            <p className="mt-1 text-xs text-[#999999]">{category}</p>
          </>
        ) : (
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e87517]">
            {category}
          </p>
        )}
      </div>

      <h3 className="max-w-3xl text-xl font-black leading-snug tracking-tight text-[#333333] transition-colors duration-300 group-hover:text-[#e87517] motion-reduce:transition-none sm:text-2xl">
        {title}
      </h3>

      <p className="mt-4 max-w-2xl text-base leading-7 text-[#707070] sm:text-[1.05rem] sm:leading-8">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#999999]">
        <time dateTime={date}>{formatPostDate(date)}</time>
        <span aria-hidden="true">•</span>
        <span>{readingTime}</span>
      </div>
    </div>
  );

  return (
    <article className="group border-t border-[#e8e8e8] transition-[border-color] duration-300 hover:border-[#e87517]/25 motion-reduce:transition-none">
      <Link
        href={`/blog/${slug}`}
        className="block py-8 sm:py-10 lg:py-12"
      >
        {image ? (
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 lg:gap-10">
            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg sm:w-[17.5rem] md:w-[20rem] lg:w-[22rem] xl:w-[23.75rem]">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 380px"
              />
            </div>

            <div className="flex min-w-0 flex-1 items-start justify-between gap-6 sm:items-center sm:gap-8">
              {articleText}
              {arrow}
            </div>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-6 sm:gap-10">
            {articleText}
            {arrow}
          </div>
        )}
      </Link>
    </article>
  );
}
