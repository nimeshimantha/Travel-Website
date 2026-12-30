import { FiCompass, FiUsers, FiMessageCircle } from 'react-icons/fi'
import Reveal from './Reveal'

const items = [
  {
    icon: FiUsers,
    title: 'Expert Chauffeur Guides',
    text: 'Warm, knowledgeable local guides and private drivers dedicated to making every mile effortless and insightful.',
  },
  {
    icon: FiCompass,
    title: '100% Tailor-Made Tours',
    text: 'Every private itinerary is shaped around your pace, interests, and preferred sanctuaries across the island.',
  },
  {
    icon: FiMessageCircle,
    title: '24/7 Concierge Support',
    text: 'Round-the-clock online assistance from planning your first draft to the moment you depart Sri Lanka.',
  },
]

export default function WhyTravelSection() {
  return (
    <section className="container py-20 md:py-24">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">The Difference</span>
        <h2 className="section-title mx-auto mt-3 max-w-2xl text-slate-900 dark:text-white">
          Why travel with Sri Lanka Travels
        </h2>
      </Reveal>

      <div className="perspective-stage mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        {items.map((it, idx) => {
          const Icon = it.icon
          return (
            <Reveal key={it.title} delay={idx * 70} className="h-full">
              <div className="card-3d flex h-full flex-col rounded-3xl p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{it.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
