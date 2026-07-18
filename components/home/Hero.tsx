import Link from "next/link";

const progressionSteps = [
  {
    title: "Apprendre",
    terms: ["curiosité", "lecture", "réflexion"],
  },
  {
    title: "Construire",
    terms: ["idées", "projets", "exécution"],
  },
  {
    title: "Transmettre",
    terms: ["partage", "formation", "impact"],
  },
];

function PhilosophyTimeline({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Parcours" className={className}>
      <ol>
        {progressionSteps.map((step, index) => (
          <li key={step.title}>
            <div>
              <p className="text-[0.9375rem] font-medium tracking-tight text-[#3d3d3d]">
                {step.title}
              </p>
              <p className="mt-1.5 text-[0.8125rem] font-normal leading-relaxed text-[#b5b5b5]">
                {step.terms.join(" \u2022 ")}
              </p>
            </div>

            {index < progressionSteps.length - 1 ? (
              <div
                aria-hidden="true"
                className="my-7 flex flex-col items-start sm:my-8 lg:my-9"
              >
                <span className="ml-[3px] h-8 w-px bg-[#e8e8e8]/35 sm:h-9" />
                <span className="ml-[-0.5px] h-[6px] w-[6px] rounded-full bg-[#e87517]" />
                <span className="ml-[3px] h-8 w-px bg-[#e8e8e8]/35 sm:h-9" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_26%_38%,rgba(232,117,23,0.03),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.009)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.009)_1px,transparent_1px)] bg-size-[56px_56px] mask-[linear-gradient(to_bottom,white_60%,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-16 sm:pb-16 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16 xl:gap-24">
          <div className="max-w-2xl lg:max-w-none">
            <p className="mb-7 text-sm font-bold uppercase tracking-[0.25em] text-[#e87517]">
              S&apos;améliorer. Exceller.
            </p>

            <h1
              id="home-hero-heading"
              className="text-[1.89rem] font-black tracking-tight text-[#333333] sm:text-[2.53rem] lg:text-[2.83rem] lg:leading-[1.08] xl:text-[3.17rem]"
            >
              <span className="block">Apprendre.</span>
              <span className="block">Construire.</span>
              <span className="block">Transmettre.</span>
            </h1>

            <p className="mt-10 max-w-[36rem] text-lg leading-[1.7] text-[#707070] sm:mt-11 sm:text-xl sm:leading-[1.75]">
              &laquo; J&apos;apprends avec curiosité, je construis des
              solutions qui répondent à des défis concrets et je transmets ce que
              j&apos;ai appris pour aider d&apos;autres personnes et
              organisations à créer un impact durable. &raquo;
            </p>

            <div className="mt-14 flex flex-col gap-3.5 sm:mt-16 sm:flex-row sm:gap-6">
              <Link
                href="/blog"
                className="inline-flex h-[3.25rem] items-center justify-center rounded-2xl bg-[#e87517] px-9 text-sm font-semibold tracking-wide text-white shadow-[0_1px_2px_rgba(232,117,23,0.12)] transition-[background-color,box-shadow] duration-300 ease-out hover:bg-[#d56a12] hover:shadow-[0_6px_20px_rgba(232,117,23,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e87517] focus-visible:ring-offset-2"
              >
                Découvrir le blog
              </Link>

              <Link
                href="/about"
                className="inline-flex h-[3.25rem] items-center justify-center rounded-2xl border border-[#e8e8e8] bg-white/90 px-9 text-sm font-semibold tracking-wide text-[#333333] transition-[border-color,background-color] duration-300 ease-out hover:border-[#e0e0e0] hover:bg-[#fafafa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#333333]/15 focus-visible:ring-offset-2"
              >
                À propos
              </Link>
            </div>
          </div>

          <PhilosophyTimeline className="mt-10 max-w-xs sm:mt-12 lg:mt-0 lg:justify-self-end lg:self-center xl:max-w-sm xl:pr-8" />
        </div>
      </div>
    </section>
  );
}
