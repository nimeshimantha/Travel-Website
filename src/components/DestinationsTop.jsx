import Reveal from './Reveal'

export default function DestinationsTop() {
  return (
    <section className="container pt-16 pb-8 text-center">
      <Reveal>
        <span className="eyebrow justify-center">A new treasure awaits wherever you roam</span>
        <h1 className="section-title mt-3 text-slate-900 dark:text-white">
          Diverse <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">Destinations</span>
        </h1>
        <p className="mt-2 font-serif text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
          Your Must-See Places Across All 9 Provinces
        </p>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
          Swap bustling city energy for a tranquil beach in under an hour, or climb from tropical
          lowlands to cool cloud forests. Discover mountains, surf breaks, whales, ancient kingdoms,
          and wild elephants across one remarkable island.
        </p>
      </Reveal>
    </section>
  )
}
