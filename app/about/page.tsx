import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/header/Header";
import AboutHero from "@/components/about/AboutHero";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Le parcours, la vision et la raison d'être d'Oulech.com — apprendre, construire et transmettre.",
  openGraph: {
    title: "À propos | Oulech",
    description:
      "Le parcours, la vision et la raison d'être d'Oulech.com — apprendre, construire et transmettre.",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#333333]">
      <Header />
      <AboutHero />
      <AboutContent />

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
