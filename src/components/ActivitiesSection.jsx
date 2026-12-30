import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import Reveal from './Reveal'
import birdImg from '../assets/activities/Bird.jpg'
import trainImg from '../assets/activities/the-train-trip-from-ella.jpg'
import kiteSurfImg from '../assets/activities/Kite surf.webp'
import maduRiverImg from '../assets/activities/madu river safari.jpg'
import scubaImg from '../assets/activities/scuba diving.jpg'
import hikingImg from '../assets/activities/Hiking.jpg'
import balloonImg from '../assets/activities/Hot_Air_Balloon.jpg'
import safariImg from '../assets/activities/safari-in-Sri-Lanka.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const activities = [
  { title: 'Bird Watching', tag: 'Nature', img: birdImg, span: 'lg:col-span-2 lg:row-span-1' },
  { title: 'Kandy to Ella Train', tag: 'Scenic Rail', img: trainImg, span: '' },
  { title: 'Kite Surfing', tag: 'Coast', img: kiteSurfImg, span: '' },
  { title: 'Madu River Safari', tag: 'Lagoon', img: maduRiverImg, span: '' },
  { title: 'Scuba Diving', tag: 'Ocean', img: scubaImg, span: '' },
  { title: 'Highland Hiking', tag: 'Adventure', img: hikingImg, span: '' },
  { title: 'Hot Air Balloon', tag: 'Sky', img: balloonImg, span: '' },
  { title: 'Wildlife Safari', tag: 'Yala & Minneriya', img: safariImg, span: 'lg:col-span-2 lg:row-span-1' },
]

export default function ActivitiesSection() {
  return (
    <section className="container py-20 md:py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Signature Experiences</span>
            <h2 className="section-title mt-3 text-slate-900 dark:text-white">
              Best activities to do in Sri Lanka
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
              Climb Sigiriya Lion Rock, ride the blue train through emerald tea hills, track wild
              leopards in Yala, and surf warm Indian Ocean breaks.
            </p>
          </div>
          <Link
            href="/experiences"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sky-700 transition hover:text-sky-500 dark:text-sky-400"
          >
            View all experiences <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      {/* Modern Bento Full-Bleed Photo Cards */}
      <div className="perspective-stage mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px]">
        {activities.map((a, idx) => (
          <Reveal key={a.title} delay={idx * 45} className={a.span}>
            <Link
              href="/experiences"
              className="group relative block h-64 w-full overflow-hidden rounded-3xl shadow-[0_20px_44px_-18px_rgba(15,23,42,0.28)] lg:h-full"
            >
              <img
                src={imgSrc(a.img)}
                alt={a.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent transition-opacity duration-300 group-hover:from-slate-950/90" />

              <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                {a.tag}
              </span>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <h3 className="text-xl font-bold leading-tight text-white drop-shadow-sm">
                  {a.title}
                </h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-slate-900">
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
