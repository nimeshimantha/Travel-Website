import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import Reveal from './Reveal'
import provincesMapImg from '../assets/sri-lanka-provinces-and-capital-map.jpg'
import kandyImg from '../assets/471485-Kandy-Sri-Lanka.webp'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function Marker({ x, y, n = 1, highlight = false }) {
  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full ${
        highlight ? 'bg-rose-500 scale-110' : 'bg-slate-900'
      } text-white h-8 w-8 text-xs font-bold shadow-[0_8px_20px_-4px_rgba(0,0,0,0.45)] ring-2 ring-white/90 transition-transform duration-200 hover:scale-125`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {n}
    </div>
  )
}

export default function ThingsToDoSection() {
  return (
    <section className="container py-20 md:py-24">
      <div className="perspective-stage grid gap-10 lg:grid-cols-3 lg:items-center">
        <Reveal>
          <span className="eyebrow">Local Perspective</span>
          <h2 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-900 dark:text-white">
            Things<br />To Do
          </h2>
          <p className="mt-2 font-serif text-2xl italic text-sky-700 dark:text-sky-400">in Sri Lanka</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
            We share Sri Lanka&apos;s diverse and authentic story — local experts, insider tips on
            where to eat, what to see, how to travel, and where to make your next unforgettable memory.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="image-3d-frame relative mx-auto w-full max-w-lg rounded-3xl bg-white p-2.5 dark:bg-slate-900">
            <img
              src={imgSrc(provincesMapImg)}
              alt="Sri Lanka provinces map"
              className="w-full rounded-2xl"
            />
            <Marker x={28} y={20} n={10} />
            <Marker x={35} y={32} n={19} />
            <Marker x={55} y={35} n={13} />
            <Marker x={60} y={40} n={14} />
            <Marker x={28} y={55} n={1} highlight />
            <Marker x={32} y={60} n={2} />
            <Marker x={42} y={80} n={4} />
            <Marker x={50} y={70} n={6} />
            <Marker x={78} y={82} n={5} />
            <Marker x={84} y={62} n={11} />
            <Marker x={70} y={50} n={8} />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <article className="card-3d group overflow-hidden rounded-3xl">
            <div className="relative overflow-hidden">
              <img
                src={imgSrc(kandyImg)}
                alt="Dalada Maligawa"
                className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-900 shadow-sm backdrop-blur-md">
                Featured • Kandy
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                Dalada Maligawa
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Temple of the Sacred Tooth Relic
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Located in the heart of Kandy, this revered Buddhist temple houses the sacred tooth relic of Lord Buddha.
              </p>
              <Link
                href="/destinations"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition hover:text-sky-500 dark:text-sky-400"
              >
                Explore Destinations
                <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
