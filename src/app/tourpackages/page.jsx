import Link from 'next/link'
import { FiArrowRight, FiClock } from 'react-icons/fi'
import Reveal from '../../components/Reveal'
import classicImg from '../../assets/destination/Dambulla.jpg'
import heritageImg from '../../assets/destination/Anuradhapura.jpg'
import safariImg from '../../assets/destination/Habarana.jpg'
import beachImg from '../../assets/destination/Bentota.webp'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

export const metadata = {
  title: 'Tour Packages | Sri Lanka Travels',
}

const packages = [
  { title: 'Classic Mini Tour', duration: '5 Days', description: 'Perfect for a quick escape — Colombo, Kandy, Dambulla, Sigiriya & Anuradhapura.', image: classicImg },
  { title: 'Best of Sri Lanka', duration: '7 Days', description: 'A week of heritage, wildlife, tea country, and cultural highlights discovery.', image: heritageImg },
  { title: 'Scenic Sri Lanka', duration: '10 Days', description: 'From Sigiriya rock fortress to Yala National Park and breathtaking hill country.', image: safariImg },
  { title: 'Ultimate Sri Lanka', duration: '14 Days', description: 'The complete island adventure — temples, safaris, beaches, and boutique stays.', image: beachImg },
]

export default function TourPackagesPage() {
  return (
    <main className="container py-14 md:py-20">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">Handcrafted Collections</span>
        <h1 className="section-title mt-3 text-slate-900 dark:text-white">
          Featured <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">Tour Packages</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every itinerary includes private chauffeur guidance, curated stays, and full customization
          around your dates.
        </p>
      </Reveal>

      <div className="perspective-stage mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((item, idx) => (
          <Reveal key={item.title} delay={idx * 65} className="h-full">
            <article className="card-3d group flex h-full flex-col overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={imgSrc(item.image)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm backdrop-blur-md">
                  <FiClock className="h-3 w-3 text-sky-600" />
                  {item.duration}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:border-sky-500 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-600"
                  >
                    Book Now
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link href="/destinations" className="btn-blue gap-2 px-8 py-3 text-sm">
          Explore All 45 Destinations <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  )
}
