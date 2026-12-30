import beachStoryImg from '../assets/travelstories/BeachStory.avif'
import backpackStoryImg from '../assets/travelstories/Backpackstory.jpg'
import historyStoryImg from '../assets/travelstories/historyStory.jpg'
import mountainStoryImg from '../assets/travelstories/mountainstory.jpg'
import safariStoryImg from '../assets/travelstories/safaristory.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const stories = [
  {
    title: 'Beach Holidays',
    kicker: 'Discover Sri Lanka’s Golden Coast',
    desc: 'Go beyond sun, sand and surf! Dive, snorkel, paddle and explore the golden beaches and enticing waters around the island...',
    img: beachStoryImg,
    featured: true,
  },
  {
    title: 'Back Packing',
    kicker: 'Rough it out in Ceylon',
    img: backpackStoryImg,
  },
  {
    title: 'History and Culture',
    kicker: 'Rich History and Richer Culture',
    img: historyStoryImg,
  },
  {
    title: 'Misty Mountains',
    kicker: 'Rolling hills of tea and jungle',
    img: mountainStoryImg,
  },
  {
    title: 'Safaris',
    kicker: 'The wild side of Sri Lanka',
    img: safariStoryImg,
  },
]

function ArrowLink() {
  return (
    <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300">
      <span>Find out more</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
      </svg>
    </a>
  )
}

function Card({ item, compact }) {
  return (
    <article className="card-3d group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className={`overflow-hidden w-full ${compact ? 'h-44 md:h-48 lg:h-52' : 'h-64 md:h-96 lg:h-[480px]'}`}>
        <img
          src={imgSrc(item.img)}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className={`font-extrabold tracking-wide text-slate-900 dark:text-slate-100 ${compact ? 'text-xl line-clamp-1' : 'text-2xl'}`}>
          {item.title}
        </h3>
        {item.kicker && (
          <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.kicker}</p>
        )}
        {!compact && item.desc && (
          <p className="mt-4 text-slate-700 dark:text-slate-300 leading-7">{item.desc}</p>
        )}
        <div className="mt-auto pt-4">
          <ArrowLink />
        </div>
      </div>
    </article>
  )
}

export default function TravelStoriesSection() {
  const [feature, ...rest] = stories
  return (
    <section className="container py-16">
      <h2 className="section-title text-slate-900 dark:text-slate-100">Travel Stories</h2>

      <div className="perspective-stage mt-8 grid gap-8 lg:grid-cols-4 items-stretch">
        <div className="lg:col-span-2">
          <Card item={feature} compact={false} />
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8 items-stretch">
          {rest.slice(0, 4).map((item) => (
            <Card key={item.title} item={item} compact={true} />
          ))}
        </div>
      </div>
    </section>
  )
}
