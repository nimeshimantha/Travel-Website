import Link from 'next/link'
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
  { title: 'Anuradhapura', img: anuradhapuraImg, description: 'Ancient city of sacred stupas, serene lakes, and timeless ruins.' },
  { title: 'Arugam Bay', img: arugamBayImg, description: 'Laid-back surf haven with golden sands and warm turquoise waters.' },
  { title: 'Bentota', img: bentotaImg, description: 'Beach escapes, lagoon cruises, and palm-fringed coastlines.' },
  { title: 'Colombo', img: colomboImg, description: 'Vibrant capital where heritage, food, and city life collide.' },
  { title: 'Dambulla', img: dambullaImg, description: 'Golden cave temples and panoramic views over the plains.' },
  { title: 'Ella', img: ellaImg, description: 'Misty hills, tea trails, and iconic train journeys.' },
  { title: 'Galle', img: galleImg, description: 'Historic fort city with cobblestone streets and ocean views.' },
  { title: 'Habarana', img: habaranaImg, description: 'Safari gateway with forests, lakes, and wildlife encounters.' },
  { title: 'Hatton', img: hattonImg, description: 'Tea country charm and highland hikes to breathtaking peaks.' },
]

function Dot() {
  return <span className="inline-block h-2 w-2 rounded-full bg-pink-500 align-middle mr-2" />
}

function Card({ item }) {
  return (
    <article className="card-3d group overflow-hidden rounded-2xl">
      <div className="aspect-[16/10] w-full overflow-hidden">
        <img
          src={imgSrc(item.img)}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
      </div>
    </article>
  )
}

export default function ExperiencesPage() {
  return (
    <section className="container py-16">
      <p className="text-center text-sm font-medium text-pink-600">
        <Dot /> Things to do in Sri Lanka
      </p>
      <h1 className="mt-2 text-center text-4xl md:text-5xl font-serif font-semibold text-slate-900 dark:text-slate-100">Experiences</h1>
      <p className="text-center text-2xl font-serif text-slate-700 dark:text-slate-300">Journey Beyond Boundaries</p>

      <div className="perspective-stage mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} item={item} />
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center gap-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-md"
            aria-current="page"
          >
            1
          </button>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400"
          >
            2
          </button>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400"
          >
            3
          </button>
          <span className="px-2 text-slate-400">...</span>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400"
          >
            10
          </button>
          <button
            type="button"
            className="arrow-btn-3d h-12 w-12 bg-sky-500 text-white border-sky-400"
            aria-label="Next page"
          >
            →
          </button>
        </div>

        <Link
          href="/tourpackages"
          className="flex items-center gap-2 text-center text-sm font-semibold uppercase tracking-wide text-sky-600 hover:text-sky-500 dark:text-sky-400"
        >
          View All Holiday Packages from Sri Lanka <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
