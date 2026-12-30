import beachesImg from '../assets/ourland/beaches.jpg'
import wildlifeImg from '../assets/ourland/wildlife.jpg'
import adventureImg from '../assets/ourland/adventuresl.jpg'
import historyImg from '../assets/ourland/history.jpg'
import sigiriyaImg from '../assets/ourland/sigirya.jpg'
import foodImg from '../assets/ourland/sl-food.webp'
import mapImg from '../assets/large-detailed-tourist-map-of-sri-lanka.jpg'
import Link from 'next/link'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const leftCategories = [
  { title: 'Popular Beaches', img: beachesImg },
  { title: 'Wildlife & Nature', img: wildlifeImg },
  { title: 'Adventure', img: adventureImg },
]

const rightCategories = [
  { title: 'History & Culture', img: historyImg },
  { title: 'Lesser Travelled', img: sigiriyaImg },
  { title: 'Gastronomy', img: foodImg },
]

function Chip({ img, title, align = 'left' }) {
  return (
    <Link
      href="/experiences"
      className={`card-3d group relative flex items-center gap-5 rounded-[2rem] bg-white/90 p-4 backdrop-blur dark:bg-slate-900/90 ${
        align === 'right' ? 'flex-row-reverse text-right' : ''
      }`}
    >
      <span className="relative inline-grid shrink-0 place-items-center">
        <img
          src={imgSrc(img)}
          alt={title}
          className="h-24 w-24 rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute -inset-1 rounded-full border-2 border-pink-400 border-dashed" />
      </span>
      <span className="text-lg md:text-xl font-semibold text-slate-800 dark:text-slate-100">{title}</span>
    </Link>
  )
}

export default function OurIslandSection() {
  return (
    <section className="container py-20">
      <p className="text-center text-sm font-medium text-pink-600">
        • Places, people, pleasures – all yours to discover.
      </p>
      <h2 className="mt-2 text-center text-4xl md:text-5xl font-serif font-semibold text-slate-900 dark:text-slate-100">Our Island</h2>
      <p className="text-center text-2xl font-serif text-slate-700 dark:text-slate-300">Sri Lanka</p>
      <p className="mt-4 text-center font-semibold">
        <Link href="/experiences" className="text-sky-700 dark:text-sky-400 hover:underline">
          View All Experiences ▸
        </Link>
      </p>

      <div className="perspective-stage mt-10 grid gap-8 lg:grid-cols-3 lg:items-center">
        <div className="space-y-6">
          {leftCategories.map((c) => (
            <Chip key={c.title} img={c.img} title={c.title} />
          ))}
        </div>

        <div className="flex justify-center">
          <img
            src={imgSrc(mapImg)}
            alt="Sri Lanka detailed tourist map"
            className="image-3d-frame max-w-md w-full rounded-2xl bg-white p-2 dark:bg-slate-900"
          />
        </div>

        <div className="space-y-6">
          {rightCategories.map((c) => (
            <Chip key={c.title} img={c.img} title={c.title} align="right" />
          ))}
        </div>
      </div>
    </section>
  )
}
