import Link from "next/link";
import Header from "@/components/layout/header/Header";

export default function ArticleNotFound() {
  return (
    <main className="min-h-screen bg-white text-[#333333]">
      <Header />

      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e87517]">
          Publication introuvable
        </p>

        <h1 className="mt-5 text-3xl font-black tracking-tight text-[#333333] sm:text-4xl">
          Cet article n&apos;existe pas.
        </h1>

        <p className="mt-5 text-lg leading-8 text-[#707070]">
          Le lien est peut-être incorrect, ou la publication a été déplacée.
        </p>

        <Link
          href="/blog"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#333333] transition-colors duration-300 hover:text-[#e87517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e87517] focus-visible:ring-offset-2"
        >
          ← Retour aux publications
        </Link>
      </div>
    </main>
  );
}
