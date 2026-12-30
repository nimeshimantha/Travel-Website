import birdImg from '../assets/activities/Bird.jpg'
import trainImg from '../assets/activities/the-train-trip-from-ella.jpg'
import kiteSurfImg from '../assets/activities/Kite surf.webp'
import maduRiverImg from '../assets/activities/madu river safari.jpg'
import scubaImg from '../assets/activities/scuba diving.jpg'
import hikingImg from '../assets/activities/Hiking.jpg'
import balloonImg from '../assets/activities/Hot_Air_Balloon.jpg'
import safariImg from '../assets/activities/safari-in-Sri-Lanka.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const activities = [
  { title: 'Bird Watching Sri Lanka', img: birdImg },
  { title: 'Kandy to Ella Train', img: trainImg },
  { title: 'Kite Surfing Sri Lanka', img: kiteSurfImg },
  { title: 'Madu River Boat Safari', img: maduRiverImg },
  { title: 'Scuba Diving Sri Lanka', img: scubaImg },
  { title: 'Sri Lanka Hiking', img: hikingImg },
  { title: 'Sri Lanka Hot Air Balloon', img: balloonImg },
  { title: 'Sri Lanka Safari', img: safariImg },
]

export default function ActivitiesSection() {
  return (
    <section className="container py-16">
      <h2 className="section-title text-slate-900 dark:text-slate-100">Best Activities to do in Sri Lanka</h2>
      <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-700 dark:text-slate-300">
        Discover the best activities in Sri Lanka, including exploring ancient temples, climb
        <span className="text-sky-700 dark:text-sky-400 font-semibold"> Sigiriya Lions Rock</span>, enjoying wildlife safaris in Yala, Udawalawa and
        <span className="text-sky-700 dark:text-sky-400 font-semibold"> Minneriya national park</span>, surfing in Arugam Bay, hiking in the Central Highlands,
        and relaxing on pristine beaches like Unawatuna and Mirissa.
      </p>

      <div className="perspective-stage mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {activities.map((a) => (
          <article key={a.title} className="card-3d group overflow-hidden rounded-2xl">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={imgSrc(a.img)}
                alt={a.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="p-4 text-center text-sm font-semibold text-slate-900 dark:text-slate-100">{a.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
