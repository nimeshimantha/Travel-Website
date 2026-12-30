import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import Reveal from '../../components/Reveal'

export const metadata = {
  title: 'Plan Your Trip | Sri Lanka Travels',
}

export default function PlanTripPage() {
  return (
    <section className="container py-20 md:py-28">
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="eyebrow justify-center">Ultimate Travel Planner</span>
        <h1 className="section-title mt-3 text-slate-900 dark:text-white">
          Plan Your Trip to <span className="font-serif italic font-normal text-sky-700 dark:text-sky-400">Sri Lanka</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Personalized private tours crafted by local destination experts — from initial route design
          to seamless chauffeur-guided travel.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="btn-blue gap-2">
            Start Your Inquiry <FiArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/tourpackages"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Browse Packages
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
