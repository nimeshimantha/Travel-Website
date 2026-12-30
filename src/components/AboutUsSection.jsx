import Link from 'next/link'
import { FiAward, FiArrowRight } from 'react-icons/fi'
import Reveal from './Reveal'

export default function AboutUsSection() {
  return (
    <section id="about" className="container py-24 md:py-28">
      <Reveal>
        <div className="perspective-stage grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Asymmetric Luxury Editorial Award Card */}
          <div className="lg:col-span-5">
            <div className="card-3d-subtle relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/70 p-8 text-slate-900 sm:p-10 dark:border-white/10 dark:from-slate-900 dark:via-sky-950 dark:to-slate-900 dark:text-white">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-800 dark:border-amber-300/40 dark:bg-amber-400/15 dark:text-amber-300">
                  <FiAward className="h-3.5 w-3.5" />
                  Gold Award • 2024
                </span>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300">
                  Wanderlust Reader Travel Awards
                </p>
                <p className="mt-3 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
                  Love Sri Lanka
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200/90 pt-6 dark:border-white/15">
                  <div>
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-300">#1</div>
                    <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Most Desirable Island</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">200K+</div>
                    <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Global Traveler Votes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-7">
            <span className="eyebrow">Global Recognition</span>
            <h2 className="section-title mt-4 text-slate-900 dark:text-white">
              Sri Lanka bags Gold — named the world&apos;s{' '}
              <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">
                most desirable island
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Voted the Most Desirable Island in the World at the{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Wanderlust Reader Travel Awards 2024
              </strong>{' '}
              in the UK. Rising from eighth place to claim Gold, Sri Lanka captivates over 200,000
              passionate travelers with its ancient kingdoms, misty highlands, wildlife sanctuaries,
              and sunlit coasts.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/destinations" className="btn-blue group gap-2">
                Explore the Island
                <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                Speak with a Concierge
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
