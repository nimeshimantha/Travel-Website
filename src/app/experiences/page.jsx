import Link from 'next/link'
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import Reveal from '../../components/Reveal'
import anuradhapuraImg from '../../assets/destination/Anuradhapura.jpg'
import arugamBayImg from '../../assets/destination/Arugam Bay.jpeg'
import bentotaImg from '../../assets/destination/Bentota.webp'
import colomboImg from '../../assets/destination/Colombo.jpg'
import dambullaImg from '../../assets/destination/Dambulla.jpg'
import ellaImg from '../../assets/destination/Ella.webp'
import galleImg from '../../assets/destination/Galle.webp'
import habaranaImg from '../../assets/destination/Habarana.jpg'
import hattonImg from '../../assets/destination/Hatton.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

export const metadata = {
  title: 'Experiences | Sri Lanka Travels',
}

const items = [
  { title: 'Anuradhapura', tag: 'Heritage', img: anuradhapuraImg, description: 'Ancient city of sacred stupas, serene lakes, and timeless ruins.' },
  { title: 'Arugam Bay', tag: 'Surf', img: arugamBayImg, description: 'Laid-back surf haven with golden sands and warm turquoise waters.' },
  { title: 'Bentota', tag: 'Beach & Lagoon', img: bentotaImg, description: 'Beach escapes, lagoon cruises, and palm-fringed coastlines.' },
  { title: 'Colombo', tag: 'City Life', img: colomboImg, description: 'Vibrant capital where heritage, food, and city life collide.' },
  { title: 'Dambulla', tag: 'Temples', img: dambullaImg, description: 'Golden cave temples and panoramic views over the plains.' },
  { title: 'Ella', tag: 'Highlands', img: ellaImg, description: 'Misty hills, tea trails, and iconic train journeys.' },
  { title: 'Galle', tag: 'Historic Fort', img: galleImg, description: 'Historic fort city with cobblestone streets and ocean views.' },
  { title: 'Habarana', tag: 'Safari', img: habaranaImg, description: 'Safari gateway with forests, lakes, and wildlife encounters.' },
  { title: 'Hatton', tag: 'Tea Country', img: hattonImg, description: 'Tea country charm and highland hikes to breathtaking peaks.' },
]

export default function ExperiencesPage() {
  return (
    <section className="container py-16 md:py-20">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">Things to do in Sri Lanka</span>
        <h1 className="section-title mt-3 text-slate-900 dark:text-white">Experiences</h1>
        <p className="mt-2 font-serif text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
          Journey Beyond Boundaries
        </p>
      </Reveal>

      <div className="perspective-stage mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <Reveal key={item.title} delay={idx * 45}>
            <article className="card-3d group overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={imgSrc(item.img)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  {item.tag}
                </span>
                <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-slate-900">
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center gap-8">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-600 text-sm font-semibold text-white shadow-md"
            aria-current="page"
          >
            1
          </button>
          {[2, 3].map((n) => (
            <button
              key={n}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-900 shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {n}
            </button>
          ))}
          <span className="px-1 text-slate-400">...</span>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-900 shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            10
          </button>
          <button
            type="button"
            className="arrow-btn-3d h-11 w-11 bg-sky-600 text-white border-sky-500"
            aria-label="Next page"
          >
            <FiArrowRight className="h-4 w-4" />
          </button>
        </div>

        <Link
          href="/tourpackages"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
        >
          View All Holiday Packages <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
