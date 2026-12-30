import Link from 'next/link'
import heroImg from '../../assets/ourland/sigirya.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

export const metadata = {
  title: 'Tours | Sri Lanka Travels',
}

export default function ToursPage() {
  return (
    <main className="container py-10 md:py-16">
      <section className="container py-16">
        <p className="text-center text-sm font-medium text-pink-600">• Go where your passion takes you</p>
        <h1 className="mt-2 text-center text-4xl md:text-5xl font-serif font-semibold text-slate-900 dark:text-slate-100">Find your journey</h1>
        <p className="text-center text-2xl font-serif text-slate-700 dark:text-slate-300">Adventure Meets Luxury in Every Destination</p>
        <p className="mx-auto mt-8 max-w-5xl text-center text-lg leading-8 text-slate-700 dark:text-slate-300">
          Exotic locations, wild adventures, romantic escapes, or off the beaten track: which path will you choose to explore our paradise isle?
          We offer you many to pick from. And, as there is much to see and do in Sri Lanka, tours to suit your specific interests and duration of stay can be tailor-made too.
        </p>
      </section>

      <section className="perspective-stage grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1">
          <img
            src={imgSrc(heroImg)}
            alt="Sigiriya rock with misty forest"
            className="image-3d-frame w-full max-w-2xl mx-auto rounded-3xl object-cover"
          />
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900 dark:text-slate-100">
            Magical Memories,
            <br />
            Bespoke experiences
          </h2>

          <div className="mt-4 space-y-4 text-slate-600 dark:text-slate-300 text-base leading-7">
            <p>
              Set out on a journey where every moment is crafted with care. Our team
              believes travel should do more than tick sights off a list—it should
              leave stories you’ll tell long after you return. With an eye for
              detail, we design one-of-a-kind itineraries that reveal Sri Lanka’s
              vibrant culture, breathtaking landscapes, and hidden corners.
            </p>
            <p>
              By understanding your interests and pace, we create trips that feel
              personal and effortless—from golden beaches and ancient temples to
              rainforests and bustling markets. Bring your wanderlust; we’ll handle
              the rest and shape an experience that’s made just for you.
            </p>
          </div>

          <div className="mt-7">
            <Link href="/plantrip" className="btn-red rounded-full px-6 py-3 text-sm md:text-base">
              PLAN YOUR TRIP TO SRI LANKA
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="perspective-stage mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[
          { value: '65,610 km²', label: 'Area' },
          { value: '09', label: 'Provinces' },
          { value: '1000+', label: 'Places to visit' },
        ].map((stat) => (
          <div key={stat.label} className="card-3d rounded-2xl p-6">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</div>
            <div className="mt-1.5 text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
