import classicImg from '../../assets/destination/Dambulla.jpg'
import heritageImg from '../../assets/destination/Anuradhapura.jpg'
import safariImg from '../../assets/destination/Habarana.jpg'
import beachImg from '../../assets/destination/Bentota.webp'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

export const metadata = {
  title: 'Tour Packages | Sri Lanka Travels',
}

const packages = [
  { title: 'Classic Mini Tour', description: 'Perfect for a quick escape - Colombo, Kandy, Dambulla, Sigiriya & Anuradhapura.', image: classicImg },
  { title: 'Best of Sri Lanka', description: 'A week of heritage, wildlife, tea country, and cultural highlights discovery journey.', image: heritageImg },
  { title: 'Scenic Sri Lanka', description: 'From Sigiriya rock fortress to Yala National Park and breathtaking hill country.', image: safariImg },
  { title: 'Ultimate Sri Lanka', description: 'The complete island adventure - temples, safaris, beaches, and more.', image: beachImg },
]

export default function TourPackagesPage() {
  return (
    <main className="container py-10 md:py-16">
      <section className="py-8 md:py-12">
        <p className="text-sm font-medium text-sky-600 dark:text-sky-400">Top Destination</p>
        <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          Featured Tour Packages
        </h1>

        <div className="perspective-stage mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((item) => (
            <article key={item.title} className="card-3d group flex flex-col rounded-2xl bg-sky-50/70 dark:bg-slate-900 overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={imgSrc(item.image)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-6">{item.description}</p>
                <button type="button" className="mt-auto pt-5">
                  <span className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-sky-600 hover:border-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-600">
                    Book Now
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button type="button" className="btn-blue rounded-full px-7 py-2.5 text-sm font-semibold">
            View All
          </button>
        </div>
      </section>
    </main>
  )
}
