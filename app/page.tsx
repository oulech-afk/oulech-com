import Header from "@/components/layout/header/Header";
import Hero from "@/components/home/Hero";
import FeaturedPosts from "@/components/home/FeaturedPosts";
import { getAllPosts } from "@/lib/blog";
import Image from "next/image";

export default async function Home() {
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-[#333333]">
      <Header />
      <Hero />
      <FeaturedPosts posts={posts} />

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
