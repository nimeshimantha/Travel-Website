'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'

const SriLanka3DMap = dynamic(() => import('./SriLanka3DMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gradient-to-br from-sky-900 via-sky-700 to-cyan-800" />
  ),
})

function CtaButtons() {
  return (
    <div className="flex flex-wrap gap-3 sm:gap-4">
      <Link
        href="/destinations"
        className="btn-blue min-h-[44px] flex-1 px-5 py-2.5 text-center text-sm sm:flex-none sm:px-6 sm:py-3 sm:text-base"
      >
        See destinations
      </Link>
      <Link
        href="/tours"
        className="btn-secondary min-h-[44px] flex-1 px-5 py-2.5 text-center text-sm sm:flex-none sm:px-6 sm:py-3 sm:text-base"
      >
        View tours
      </Link>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-900 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950 lg:min-h-[calc(100svh-4rem)] lg:justify-center lg:bg-none">
      {/* 1. Top on mobile/tablet: Headline + Subtitle (and desktop overlay with CTAs) */}
      <div className="relative z-10 pt-8 pb-6 lg:pointer-events-none lg:py-0">
        <div className="container">
          <div className="pointer-events-auto max-w-xl text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.42)] lg:max-w-2xl">
            <h1 className="font-serif text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.08] tracking-tight">
              Where Dreams Take Flight
            </h1>
            <p className="mt-3 text-base opacity-95 sm:mt-4 sm:text-xl md:text-2xl">
              Your Home, Your Journey, Your Hospitality Haven
            </p>
            {/* Desktop CTAs stay directly beneath subtitle */}
            <div className="mt-8 hidden lg:block">
              <CtaButtons />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle on mobile/tablet: Interactive 3D Sri Lanka Map */}
      <div className="relative h-[400px] w-full sm:h-[460px] lg:absolute lg:inset-0 lg:h-full">
        <SriLanka3DMap />
      </div>

      {/* 3. Bottom on mobile/tablet: CTA Buttons cleanly below the 3D map */}
      <div className="relative z-10 px-4 pt-5 pb-8 lg:hidden">
        <div className="container px-0">
          <CtaButtons />
        </div>
      </div>
    </section>
  )
}
