import Link from 'next/link'
import { FiArrowRight, FiClock } from 'react-icons/fi'
import Reveal from './Reveal'
import ayurvedaImg from '../assets/packages/ayuruveda.webp'
import adventureImg from '../assets/packages/adventure.jpg'
import beachImg from '../assets/packages/beach.jpg'
import cultureImg from '../assets/packages/culture.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const packages = [
  {
    title: 'Wellness & Ayurveda Retreat',
    duration: '14 Days',
    summary: 'Restorative coastal sanctuaries, herbal therapies, yoga, and tranquil highland escapes.',
    img: ayurvedaImg,
  },
  {
    title: 'Adventure & Nature Expedition',
    duration: '14 Days',
    summary: 'Cloud-forest treks, white-water rafting, misty train rides, and leopard safaris.',
    img: adventureImg,
  },
  {
    title: 'Golden Beach Explorer',
    duration: '14 Days',
    summary: 'Unwind across Bentota, Mirissa, Unawatuna, and Trincomalee’s sunlit turquoise bays.',
    img: beachImg,
  },
  {
    title: 'Cultural Heritage Journey',
    duration: '14 Days',
    summary: 'Walk ancient kingdoms from Anuradhapura and Sigiriya to sacred Kandy temples.',
    img: cultureImg,
  },
]

export default function TourPackagesSection() {
  return (
    <section className="container py-20 md:py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Curated Itineraries</span>
            <h2 className="section-title mt-3 text-slate-900 dark:text-white">
              Best tour packages in Sri Lanka
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
              Thoughtfully paced 14-day private journeys blending heritage, wildlife, coastal serenity,
              and Ceylon hospitality.
            </p>
          </div>
          <Link
            href="/tourpackages"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sky-700 transition hover:text-sky-500 dark:text-sky-400"
          >
            All packages <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="perspective-stage mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((p, idx) => (
          <Reveal key={p.title} delay={idx * 65} className="h-full">
            <article className="card-3d group flex h-full flex-col overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={imgSrc(p.img)}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 to-transparent" />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm backdrop-blur-md">
                  <FiClock className="h-3 w-3 text-sky-600" />
                  {p.duration}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {p.summary}
                </p>
                <Link
                  href="/tourpackages"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sky-700 transition group-hover:text-sky-500 dark:text-sky-400"
                >
                  Explore Package
                  <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
