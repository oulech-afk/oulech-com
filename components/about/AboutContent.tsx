import Link from "next/link";
import type { ReactNode } from "react";

const proseClassName =
  "text-[1.0625rem] leading-[1.8] text-[#444444] sm:text-lg sm:leading-[1.85]";

function ProseParagraph({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`${proseClassName} ${className}`}>{children}</p>;
}

function JournalLead({ word, children }: { word: string; children: ReactNode }) {
  return (
    <ProseParagraph className="mt-12 sm:mt-14">
      <span className="font-black text-[#333333]">{word}</span> {children}
    </ProseParagraph>
  );
}

export default function AboutContent() {
  return (
    <article className="bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl border-t border-[#ececec]/80 py-16 sm:py-20 lg:py-24">
          <h2 className="text-3xl font-black tracking-tight text-[#333333] sm:text-4xl">
            Un parcours, pas une ligne droite.
          </h2>

          <div className="mt-10 space-y-6 sm:mt-12">
            <ProseParagraph>
              J&apos;ai travaillé dans la technologie, la gestion, le
              développement international et aujourd&apos;hui dans la
              transformation des systèmes de santé. Des univers qui peuvent
              sembler éloignés les uns des autres.
            </ProseParagraph>
            <ProseParagraph>
              Pourtant, depuis des années, je fais essentiellement la même
              chose : essayer de comprendre des problèmes complexes et construire
              des solutions qui fonctionnent dans le monde réel.
            </ProseParagraph>
            <ProseParagraph>
              Aujourd&apos;hui, une partie de ce travail se déroule au Tchad, au
              cœur d&apos;un système de santé confronté à des défis
              considérables. J&apos;y accompagne des transformations qui touchent
              aux données, à la technologie, aux organisations et, surtout, à la
              capacité de transformer des décisions en résultats.
            </ProseParagraph>

            <JournalLead word="Apprendre.">
              Je crois profondément à l&apos;apprentissage continu. Lire,
              observer, voyager, écouter des personnes qui pensent différemment,
              expérimenter de nouveaux outils, remettre en question ses propres
              certitudes : apprendre est pour moi une discipline permanente.
            </JournalLead>
            <ProseParagraph>
              Une grande partie de ce que je sais aujourd&apos;hui vient moins de
              ce que l&apos;on m&apos;a enseigné que de ce que j&apos;ai essayé de
              comprendre par moi-même.
            </ProseParagraph>

            <JournalLead word="Construire.">
              Les idées ont de la valeur lorsqu&apos;elles deviennent quelque
              chose.
            </JournalLead>
            <ProseParagraph>
              Un projet. Une organisation. Un système. Une solution. Parfois
              simplement une meilleure manière de faire.
            </ProseParagraph>
            <ProseParagraph>
              Mon travail m&apos;a appris que les problèmes complexes ne se
              résolvent pas uniquement avec de grandes stratégies. Ils se
              résolvent aussi par l&apos;exécution, la persévérance et une
              succession de petites décisions bien prises.
            </ProseParagraph>

            <blockquote className="my-8 border-l-2 border-[#e87517]/35 pl-6 text-lg leading-8 text-[#555555] italic sm:my-10 sm:text-xl sm:leading-[1.75]">
              C&apos;est probablement là que je me sens le plus à ma place :
              entre l&apos;idée et sa réalisation.
            </blockquote>

            <JournalLead word="Transmettre.">
              Avec le temps, j&apos;ai compris qu&apos;apprendre et construire ne
              suffisaient pas.
            </JournalLead>
            <ProseParagraph>Il faut aussi transmettre.</ProseParagraph>
            <ProseParagraph>
              Partager ce qui a fonctionné, mais également ce qui a échoué.
              Expliquer les méthodes, les outils, les erreurs et les enseignements
              qui peuvent permettre à quelqu&apos;un d&apos;aller plus vite ou
              plus loin.
            </ProseParagraph>
            <ProseParagraph>
              C&apos;est l&apos;une des raisons pour lesquelles Oulech.com
              existe.
            </ProseParagraph>
          </div>

          <div className="mt-16 sm:mt-20 lg:mt-24">
            <h2 className="text-3xl font-black tracking-tight text-[#333333] sm:text-4xl">
              Pourquoi ce site ?
            </h2>

            <div className="mt-8 space-y-6 sm:mt-10">
              <ProseParagraph>
                Ce site n&apos;est ni un CV en ligne ni une vitrine
                institutionnelle. C&apos;est avant tout un espace de réflexion et
                de transmission.
              </ProseParagraph>
              <ProseParagraph>
                J&apos;y partage progressivement ce que j&apos;apprends à
                travers mon travail, mes projets, mes lectures, mes expériences et
                les personnes que je rencontre.
              </ProseParagraph>
              <ProseParagraph>
                Les sujets pourront être différents — leadership, technologie,
                santé, transformation des organisations, productivité,
                apprentissage ou simplement certaines expériences de vie — mais le
                fil conducteur reste le même :{" "}
                <span className="font-medium text-[#333333]">
                  chercher à mieux comprendre pour mieux agir.
                </span>
              </ProseParagraph>
              <ProseParagraph>
                Je n&apos;ai pas la prétention d&apos;avoir toutes les réponses,
                mais après des années à apprendre, essayer, réussir certaines
                choses et en rater d&apos;autres, je pense que l&apos;expérience
                prend davantage de valeur lorsqu&apos;elle est partagée.
              </ProseParagraph>
            </div>
          </div>

          <div className="mt-16 border-t border-[#ececec]/80 pt-16 sm:mt-20 sm:pt-20 lg:mt-24 lg:pt-24">
            <p className="text-[1.89rem] font-black tracking-tight text-[#333333] sm:text-[2.53rem] lg:text-[2.83rem] lg:leading-[1.08] xl:text-[3.17rem]">
              <span className="block">Apprendre.</span>
              <span className="block">Construire.</span>
              <span className="block">Transmettre.</span>
            </p>

            <p className={`mt-8 max-w-[36rem] sm:mt-10 ${proseClassName}`}>
              C&apos;est simplement ce que j&apos;essaie de faire ici.
            </p>

            <div className="mt-10 sm:mt-12">
              <Link
                href="/blog"
                className="inline-flex h-[3.25rem] items-center justify-center rounded-2xl bg-[#e87517] px-9 text-sm font-semibold tracking-wide text-white shadow-[0_1px_2px_rgba(232,117,23,0.12)] transition-[background-color,box-shadow] duration-300 ease-out hover:bg-[#d56a12] hover:shadow-[0_6px_20px_rgba(232,117,23,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e87517] focus-visible:ring-offset-2"
              >
                Découvrir le blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
