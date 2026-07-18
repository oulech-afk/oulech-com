import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import fg from "fast-glob";

const BLOG_DIRECTORY = path.join(process.cwd(), "content/blog");

const VALID_PILLARS = ["Apprendre", "Construire", "Transmettre"] as const;

export type BlogPillar = (typeof VALID_PILLARS)[number];

function normalizePillar(value: unknown): BlogPillar | null {
  if (typeof value !== "string") {
    return null;
  }

  return (
    VALID_PILLARS.find(
      (pillar) => pillar.toLowerCase() === value.trim().toLowerCase(),
    ) ?? null
  );
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function resolvePublicAsset(assetPath: string): string | null {
  if (!assetPath) {
    return null;
  }

  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }

  if (!assetPath.startsWith("/")) {
    return null;
  }

  const filePath = path.join(process.cwd(), "public", assetPath);

  return fs.existsSync(filePath) ? assetPath : null;
}

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  pillar: BlogPillar | null;
  image: string;
  featured: boolean;
  readingTime: string;
  content: string;
};

export async function getAllPosts(): Promise<BlogPost[]> {
  const files = await fg("**/*.mdx", {
    cwd: BLOG_DIRECTORY,
    ignore: ["drafts/**"],
  });

  const posts = files.map((file) => {
    const fullPath = path.join(BLOG_DIRECTORY, file);
    const source = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(source);

    return {
      slug: path.basename(file, ".mdx"),
      title: data.title ?? "",
      description: data.description ?? "",
      date: data.date ?? "",
      author: data.author ?? "Oulech Salim Taha",
      category: data.category ?? "Non classé",
      pillar: normalizePillar(data.pillar),
      image: resolvePublicAsset(data.image ?? "") ?? "",
      featured: data.featured ?? false,
      readingTime: readingTime(content).text,
      content,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();

  return posts.find((post) => post.slug === slug);
}

export async function getRecentPostsExcluding(
  currentSlug: string,
  limit = 2,
): Promise<BlogPost[]> {
  const posts = await getAllPosts();

  return posts.filter((post) => post.slug !== currentSlug).slice(0, limit);
}