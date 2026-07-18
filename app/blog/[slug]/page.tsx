import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/header/Header";
import ArticleHeader from "@/components/blog/ArticleHeader";
import ArticleContent from "@/components/blog/ArticleContent";
import ContinueReading from "@/components/blog/ContinueReading";
import {
  getAllPosts,
  getPostBySlug,
  getRecentPostsExcluding,
} from "@/lib/blog";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      ...(post.image ? { images: [{ url: post.image }] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRecentPostsExcluding(slug, 2);

  return (
    <main className="min-h-screen bg-white text-[#333333]">
      <Header />

      <div className="mx-auto max-w-3xl px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#666666] transition-colors duration-300 hover:text-[#e87517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e87517] focus-visible:ring-offset-2"
        >
          ← Retour aux publications
        </Link>

        <article>
          <ArticleHeader {...post} />
          <ArticleContent content={post.content} />
        </article>
      </div>

      <ContinueReading posts={relatedPosts} />

      <footer className="border-t border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <Image
            src="/images/branding/logo-oulech-v2.png"
            alt="Oulech — S'améliorer, Exceller"
            width={260}
            height={140}
            className="h-auto w-[210px]"
          />

          <p className="text-sm text-[#777777]">
            © {new Date().getFullYear()} Oulech. Tous droits réservés.
          </p>
        </div>
      </footer>
    </main>
  );
}
