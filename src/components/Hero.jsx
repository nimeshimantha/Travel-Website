'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'

const SriLanka3DMap = dynamic(() => import('./SriLanka3DMap'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-sky-900 via-sky-700 to-cyan-800" />
  ),
})

export default function Hero() {
  return (
    <section className="relative min-h-svh w-full overflow-hidden">
      <SriLanka3DMap />
      <div className="pointer-events-none relative z-10 container flex min-h-svh items-center">
        <div className="pointer-events-auto max-w-2xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold leading-tight">
            Where Dreams Take Flight
          </h1>
          <p className="mt-4 text-lg sm:text-xl md:text-2xl opacity-95">
            Your Home, Your Journey, Your Hospitality Haven
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/destinations" className="btn-blue">See destinations</Link>
            <Link href="/tours" className="btn-secondary">View tours</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
