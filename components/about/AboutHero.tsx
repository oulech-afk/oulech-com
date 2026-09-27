export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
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
        <div className="mx-auto max-w-3xl">
          <p className="mb-7 text-sm font-bold uppercase tracking-[0.25em] text-[#e87517]">
            À propos
          </p>

          <h1
            id="about-hero-heading"
            className="text-[1.89rem] font-black tracking-tight text-[#333333] sm:text-[2.53rem] lg:text-[2.83rem] lg:leading-[1.08] xl:text-[3.17rem]"
          >
            <span className="block">Je crois davantage aux choses</span>
            <span className="block">que l&apos;on construit qu&apos;aux titres</span>
            <span className="block">que l&apos;on porte.</span>
          </h1>

          <p className="mt-10 max-w-[36rem] text-[1.0625rem] leading-[1.8] text-[#444444] sm:mt-11 sm:text-lg sm:leading-[1.85]">
            Mais Oulech.com n&apos;est pas le site de ma fonction. C&apos;est le
            carnet d&apos;un parcours.
          </p>
        </div>
      </div>
    </section>
  );
}
