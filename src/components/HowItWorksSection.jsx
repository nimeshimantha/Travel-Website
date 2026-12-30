import Reveal from './Reveal'
import circleImg from '../assets/Travel and Tuorism.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const steps = [
  {
    title: 'Dreaming',
    text: 'Explore regions, seasons, and iconic destinations that spark your ideal island escape.',
  },
  {
    title: 'Send Enquiry & Receive Itinerary',
    text: 'Share your dates and travel style to receive a tailored private Sri Lanka itinerary.',
  },
  {
    title: 'Get ready to fly',
    text: 'Everything from boutique stays to chauffeur guides is arranged seamlessly before arrival.',
  },
  {
    title: 'Experience and share',
    text: 'Immerse yourself in Ceylon hospitality and carry lifelong stories home.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="container py-20 md:py-24">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">Effortless Planning</span>
        <h2 className="section-title mx-auto mt-3 max-w-2xl text-slate-900 dark:text-white">
          How your holiday planning works
        </h2>
      </Reveal>

      <div className="perspective-stage mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <img
            src={imgSrc(circleImg)}
            alt="Sri Lanka scenery"
            className="image-3d-frame w-full rounded-[2rem] object-cover"
          />
        </Reveal>

        {/* Modern Vertical Timeline / Stepper */}
        <Reveal delay={100} className="relative pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-sky-500/60 via-sky-300/40 to-transparent dark:from-sky-400/50 dark:via-slate-700"
          />
          <div className="space-y-8">
            {steps.map((s, idx) => (
              <div key={s.title} className="relative">
                <span className="absolute -left-14 top-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-xs font-bold text-white shadow-lg ring-4 ring-[#fafaf9] dark:ring-slate-950">
                  0{idx + 1}
                </span>
                <div className="card-3d-subtle rounded-2xl bg-white p-5 dark:border dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
