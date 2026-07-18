import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import FeaturedPostCard from "./FeaturedPostCard";

type FeaturedPostsProps = {
  posts: BlogPost[];
};

export default function FeaturedPosts({ posts }: FeaturedPostsProps) {
  return (
    <section
      aria-labelledby="featured-posts-heading"
      className="border-t border-[#ececec]/80 bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <h2
            id="featured-posts-heading"
            className="text-3xl font-black tracking-tight text-[#333333] sm:text-4xl"
          >
            Réflexions récentes
          </h2>

          <p className="mt-5 text-lg leading-[1.7] text-[#707070] sm:text-xl sm:leading-[1.75]">
            Quelques idées, expériences et enseignements que je partage au fil
            de mon parcours.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="mt-12 sm:mt-14 lg:mt-16">
            {posts.map((post) => (
              <FeaturedPostCard key={post.slug} {...post} />
            ))}
          </div>
        ) : null}

        <div className="mt-12 border-t border-[#ececec]/80 pt-8 sm:mt-14 sm:pt-10">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#333333] transition-colors duration-300 hover:text-[#e87517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e87517] focus-visible:ring-offset-2"
          >
            Explorer toutes les publications
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
