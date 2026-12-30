import Link from 'next/link'
import provincesMapImg from '../assets/sri-lanka-provinces-and-capital-map.jpg'
import kandyImg from '../assets/471485-Kandy-Sri-Lanka.webp'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function Marker({ x, y, n = 1, highlight = false }) {
  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full ${
        highlight ? 'bg-red-500 scale-110' : 'bg-sky-900'
      } text-white h-8 w-8 text-xs font-bold shadow-[0_8px_18px_-4px_rgba(0,0,0,0.45)] ring-2 ring-white/80 transition-transform duration-200 hover:scale-125`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {n}
    </div>
  )
}

export default function ThingsToDoSection() {
  return (
    <section className="container py-20">
      <div className="perspective-stage grid gap-10 lg:grid-cols-3 lg:items-start">
        <div>
          <h2 className="text-6xl font-extrabold leading-none text-slate-900 dark:text-slate-100">
            Things<br />To Do
          </h2>
          <p className="mt-2 text-2xl tracking-wide text-sky-700 dark:text-sky-400 font-medium">in Sri Lanka</p>
          <p className="mt-8 max-w-xl text-slate-700 dark:text-slate-300 leading-8">
            We want to share Sri Lanka's extraordinarily diverse and authentic story with the rest of the world. We
            want to help you discover the many thousands of different ways in which you can fall in love with our home
            and plan the perfect trip; local experts, local perspective and all the best tips on where to eat, what to do,
            who to meet, how to get there and where to make your next favourite memory.
          </p>
        </div>

        <div className="image-3d-frame relative mx-auto w-full max-w-lg rounded-2xl bg-white p-2 dark:bg-slate-900">
          <img
            src={imgSrc(provincesMapImg)}
            alt="Sri Lanka provinces map"
            className="w-full rounded-xl"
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

        <article className="card-3d group overflow-hidden rounded-2xl">
          <div className="overflow-hidden">
            <img
              src={imgSrc(kandyImg)}
              alt="Dalada Maligawa"
              className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Dalada Maligawa</h3>
            <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              The Temple of the Sacred Tooth Relic
            </p>
            <p className="mt-4 text-slate-700 dark:text-slate-300 leading-7 line-clamp-3">
              Located in Kandy, Sri Lanka, it is the highly revered Buddhist temple that houses the sacred tooth relic of Lord Buddha.
            </p>
            <Link
              href="/destinations"
              aria-label="Explore destinations"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition hover:bg-sky-500 hover:border-sky-500 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-500"
            >
              →
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
