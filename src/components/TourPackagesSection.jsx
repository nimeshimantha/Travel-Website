import ayurvedaImg from '../assets/packages/ayuruveda.webp'
import adventureImg from '../assets/packages/adventure.jpg'
import beachImg from '../assets/packages/beach.jpg'
import cultureImg from '../assets/packages/culture.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const packages = [
  { title: 'Sri Lanka 14 Days Wellness and Ayurveda Tour Itinerary', img: ayurvedaImg },
  { title: '14 Days Sri Lanka Adventure and Nature Tour', img: adventureImg },
  { title: '14 Days Sri Lanka Beach Explorer', img: beachImg },
  { title: '14 Days Sri Lanka Cultural Tour', img: cultureImg },
]

export default function TourPackagesSection() {
  return (
    <section className="container py-16">
      <h2 className="section-title text-slate-900 dark:text-slate-100">Best Tour Packages in Sri Lanka</h2>
      <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-700 dark:text-slate-300">
        The best tour packages in Sri Lanka include cultural heritage tours, wildlife safaris, beach holidays,
        and scenic train journeys. Explore ancient cities, national parks, coastal resorts, and tea plantations
        for a diverse and memorable travel experience.
      </p>

      <div className="perspective-stage mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((p) => (
          <article key={p.title} className="card-3d group overflow-hidden rounded-2xl">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={imgSrc(p.img)}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="p-4 text-center text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {p.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  )
}
