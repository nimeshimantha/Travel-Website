import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import Reveal from './Reveal'
import beachesImg from '../assets/ourland/beaches.jpg'
import wildlifeImg from '../assets/ourland/wildlife.jpg'
import adventureImg from '../assets/ourland/adventuresl.jpg'
import historyImg from '../assets/ourland/history.jpg'
import sigiriyaImg from '../assets/ourland/sigirya.jpg'
import foodImg from '../assets/ourland/sl-food.webp'
import mapImg from '../assets/large-detailed-tourist-map-of-sri-lanka.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const leftCategories = [
  { title: 'Popular Beaches', sub: 'Mirissa, Bentota & East Coast', img: beachesImg },
  { title: 'Wildlife & Nature', sub: 'Leopards, elephants & cloud forests', img: wildlifeImg },
  { title: 'Adventure', sub: 'Surfing, rafting & mountain trails', img: adventureImg },
]

const rightCategories = [
  { title: 'History & Culture', sub: 'Eight UNESCO World Heritage sites', img: historyImg },
  { title: 'Lesser Travelled', sub: 'Remote islands & hidden peaks', img: sigiriyaImg },
  { title: 'Gastronomy', sub: 'Spice trails & coastal cuisine', img: foodImg },
]

function Chip({ img, title, sub, align = 'left' }) {
  return (
    <Link
      href="/experiences"
      className={`card-3d group flex items-center gap-4 rounded-full p-2.5 pr-6 ${
        align === 'right' ? 'flex-row-reverse pl-6 pr-2.5 text-right' : ''
      }`}
    >
      <span className="relative inline-grid shrink-0 place-items-center">
        <img
          src={imgSrc(img)}
          alt={title}
          className="h-20 w-20 rounded-full object-cover ring-4 ring-sky-500/15 transition-all duration-500 group-hover:scale-105 group-hover:ring-sky-500/40"
        />
      </span>
      <div className="min-w-0">
        <div className="text-base font-bold text-slate-900 dark:text-white">{title}</div>
        <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sub}</div>
      </div>
    </Link>
  )
}

export default function OurIslandSection() {
  return (
    <section className="container py-20 md:py-24">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">Places • People • Pleasures</span>
        <h2 className="section-title mt-3 text-slate-900 dark:text-white">
          Our Island <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">Sri Lanka</span>
        </h2>
        <div className="mt-4">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition hover:text-sky-500 dark:text-sky-400"
          >
            View All Experiences <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="perspective-stage mt-12 grid gap-8 lg:grid-cols-3 lg:items-center">
        <Reveal className="space-y-5">
          {leftCategories.map((c) => (
            <Chip key={c.title} img={c.img} title={c.title} sub={c.sub} />
          ))}
        </Reveal>

        <Reveal delay={100} className="flex justify-center">
          <img
            src={imgSrc(mapImg)}
            alt="Sri Lanka detailed tourist map"
            className="image-3d-frame w-full max-w-md rounded-3xl bg-white p-2.5 dark:bg-slate-900"
          />
        </Reveal>

        <Reveal delay={150} className="space-y-5">
          {rightCategories.map((c) => (
            <Chip key={c.title} img={c.img} title={c.title} sub={c.sub} align="right" />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
