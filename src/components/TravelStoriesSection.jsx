import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import Reveal from './Reveal'
import beachStoryImg from '../assets/travelstories/BeachStory.avif'
import backpackStoryImg from '../assets/travelstories/Backpackstory.jpg'
import historyStoryImg from '../assets/travelstories/historyStory.jpg'
import mountainStoryImg from '../assets/travelstories/mountainstory.jpg'
import safariStoryImg from '../assets/travelstories/safaristory.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const stories = [
  {
    title: 'Beach Holidays',
    kicker: 'Golden Coast',
    desc: 'Dive, snorkel, paddle, and unwind along palm-fringed shores from Mirissa and Bentota to Trincomalee.',
    img: beachStoryImg,
    featured: true,
  },
  {
    title: 'Back Packing',
    kicker: 'Island Trail',
    img: backpackStoryImg,
  },
  {
    title: 'History & Culture',
    kicker: 'Ancient Ceylon',
    img: historyStoryImg,
  },
  {
    title: 'Misty Mountains',
    kicker: 'Tea Country',
    img: mountainStoryImg,
  },
  {
    title: 'Wild Safaris',
    kicker: 'National Parks',
    img: safariStoryImg,
  },
]

function StoryCard({ item, featured = false }) {
  return (
    <Link
      href="/destinations"
      className={`group relative block overflow-hidden rounded-3xl shadow-[0_24px_48px_-20px_rgba(15,23,42,0.3)] ${
        featured ? 'h-96 lg:h-full lg:min-h-[520px]' : 'h-60 lg:h-[248px]'
      }`}
    >
      <img
        src={imgSrc(item.img)}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

      <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
        {item.kicker}
      </span>

      <div className="absolute bottom-6 left-6 right-6 text-white">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className={`font-serif font-semibold leading-tight ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
              {item.title}
            </h3>
            {featured && item.desc && (
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-200">
                {item.desc}
              </p>
            )}
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-slate-900">
            <FiArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function TravelStoriesSection() {
  const [feature, ...rest] = stories
  return (
    <section className="container py-20 md:py-24">
      <Reveal>
        <span className="eyebrow">Editorial Journal</span>
        <h2 className="section-title mt-3 text-slate-900 dark:text-white">Travel stories</h2>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-4">
        <Reveal className="lg:col-span-2">
          <StoryCard item={feature} featured />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          {rest.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 60}>
              <StoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
