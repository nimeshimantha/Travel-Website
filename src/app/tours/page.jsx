import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import Reveal from '../../components/Reveal'
import heroImg from '../../assets/ourland/sigirya.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

export const metadata = {
  title: 'Tours | Sri Lanka Travels',
}

export default function ToursPage() {
  return (
    <main className="container py-12 md:py-20">
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="eyebrow justify-center">Go where your passion takes you</span>
        <h1 className="section-title mt-3 text-slate-900 dark:text-white">
          Find your <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">journey</span>
        </h1>
        <p className="mt-2 font-serif text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
          Adventure Meets Luxury in Every Destination
        </p>
        <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
          Exotic locations, wild adventures, romantic escapes, or off the beaten track: every tour is
          thoughtfully tailored to your interests, pace, and stay duration.
        </p>
      </Reveal>

      <Reveal className="perspective-stage mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 lg:order-1">
          <img
            src={imgSrc(heroImg)}
            alt="Sigiriya rock with misty forest"
            className="image-3d-frame mx-auto w-full max-w-2xl rounded-[2rem] object-cover"
          />
        </div>

        <div className="order-1 lg:order-2">
          <span className="eyebrow">Tailor-Made Craftsmanship</span>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Magical Memories,
            <br />
            <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">
              Bespoke experiences
            </span>
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Set out on a journey where every moment is crafted with care. We believe travel should
              do more than tick sights off a list — it should leave stories you tell long after you
              return.
            </p>
            <p>
              From golden beaches and ancient temples to rainforests and bustling markets, bring your
              wanderlust and we will shape an effortless itinerary made just for you.
            </p>
          </div>

          <div className="mt-8">
            <Link href="/plantrip" className="btn-red group gap-2 px-7 py-3.5 text-sm">
              Plan Your Trip to Sri Lanka
              <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Reveal>

      {/* Modern Stat Highlight Cards */}
      <div className="perspective-stage mt-20 grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
        {[
          { value: '65,610 km²', label: 'Island Area', desc: 'Compact diversity in every direction' },
          { value: '09', label: 'Provinces', desc: 'Culture, coast & highlands united' },
          { value: '1000+', label: 'Places to Visit', desc: 'Timeless wonders & hidden corners' },
        ].map((stat, idx) => (
          <Reveal key={stat.label} delay={idx * 70}>
            <div className="card-3d rounded-3xl bg-gradient-to-br from-white to-sky-50/50 p-8 dark:from-slate-900 dark:to-sky-950/30">
              <div className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
                {stat.label}
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{stat.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
