import Header from "@/components/layout/header/Header";
import FeaturedPostCard from "@/components/home/FeaturedPostCard";
import Image from "next/image";
import { getAllPosts } from "@/lib/blog";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="min-h-screen bg-white text-[#333333]">
      {/* En-tête */}
      <Header />

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 lg:px-10 lg:pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#e87517]">
            S’améliorer. Exceller.
          </p>

          <h1 className="text-5xl font-black tracking-tight text-[#333333] sm:text-6xl lg:text-7xl">
            Des idées qui deviennent des résultats.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#707070] sm:text-xl">
            Réflexions, expériences et méthodes autour de la discipline, du
            leadership, de la santé publique, de l’innovation et de l’Afrique.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="mb-8 flex items-end justify-between border-b border-[#e5e5e5] pb-5">
          <h2 className="text-3xl font-black tracking-tight">
            Derniers articles
          </h2>

          <span className="text-sm text-[#808080]">
            {posts.length} article{posts.length > 1 ? "s" : ""}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl bg-[#f7f7f7] px-8 py-16 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[12px] border-[#e87517] text-2xl font-black">
              O
            </div>

            <p className="text-lg font-semibold">
              Aucun article publié pour le moment.
            </p>
          </div>
        ) : (
          <div>
            {posts.map((post) => (
              <FeaturedPostCard key={post.slug} {...post} />
            ))}
          </div>
        )}
      </section>

      {/* Pied de page */}
      <footer className="border-t border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <Image
            src="/images/branding/logo-oulech-v2.png"
            alt="Oulech — S’améliorer, Exceller"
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