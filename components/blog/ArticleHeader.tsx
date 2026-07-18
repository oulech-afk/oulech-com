import type { BlogPost } from "@/lib/blog";
import { formatPostDate } from "@/lib/blog";

type ArticleHeaderProps = Pick<
  BlogPost,
  "pillar" | "category" | "title" | "description" | "date" | "readingTime"
>;

export default function ArticleHeader({
  pillar,
  category,
  title,
  description,
  date,
  readingTime,
}: ArticleHeaderProps) {
  const showCategory = Boolean(category) && category !== "Non classé";
  const showMeta = Boolean(pillar) || showCategory;
  const showDescription = Boolean(description);
  const showDate = Boolean(date);
  const showReadingTime = Boolean(readingTime);

  return (
    <header className="mt-10 sm:mt-12">
      {showMeta ? (
        <div className="mb-6">
          {pillar ? (
            <>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e87517]">
                {pillar}
              </p>
              {showCategory ? (
                <p className="mt-1 text-xs text-[#999999]">{category}</p>
              ) : null}
            </>
          ) : showCategory ? (
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e87517]">
              {category}
            </p>
          ) : null}
        </div>
      ) : null}

      <h1 className="text-3xl font-black tracking-tight text-[#333333] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h1>

      {showDescription ? (
        <p className="mt-5 text-lg leading-8 text-[#707070] sm:mt-6 sm:text-xl sm:leading-[1.75]">
          {description}
        </p>
      ) : null}

      {showDate || showReadingTime ? (
        <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#ececec] pt-6 text-sm text-[#999999] sm:mt-8">
          {showDate ? <time dateTime={date}>{formatPostDate(date)}</time> : null}
          {showDate && showReadingTime ? (
            <span aria-hidden="true">•</span>
          ) : null}
          {showReadingTime ? <span>{readingTime}</span> : null}
        </div>
      ) : null}
    </header>
  );
}
