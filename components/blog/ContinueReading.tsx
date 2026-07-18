import type { BlogPost } from "@/lib/blog";
import FeaturedPostCard from "@/components/home/FeaturedPostCard";

type ContinueReadingProps = {
  posts: BlogPost[];
};

export default function ContinueReading({ posts }: ContinueReadingProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="continue-reading-heading"
      className="border-t border-[#ececec]/80 bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10">
        <h2
          id="continue-reading-heading"
          className="text-2xl font-black tracking-tight text-[#333333] sm:text-3xl"
        >
          Continuer la lecture
        </h2>

        <div className="mt-10 sm:mt-12">
          {posts.map((post) => (
            <FeaturedPostCard key={post.slug} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
