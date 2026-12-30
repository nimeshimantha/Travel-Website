'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import groupImg from '../assets/Intro/Group.webp'
import hotelImg from '../assets/Intro/Hotel.jpeg'
import authenticImg from '../assets/Intro/Authentic.png'
import adventureImg from '../assets/Intro/Adventure.jpg'
import luxuryImg from '../assets/Intro/Luxery1.jpg'
import sketchMapImg from '../assets/Travel Sketch Map.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

const journeys = [
  {
    title: 'Join a',
    subtitle: 'Group',
    img: groupImg,
    ring: 'border-lime-700',
    tagline: 'Curated small-group island departures',
  },
  {
    title: 'Sri Lanka',
    subtitle: 'with Hotel',
    img: hotelImg,
    ring: 'border-sky-600',
    tagline: 'Handpicked boutique stays & resorts',
  },
  {
    title: 'Authentic',
    subtitle: 'Ceylon',
    img: authenticImg,
    ring: 'border-sky-500 dark:border-sky-400',
    tagline: 'Culture, temples & timeless traditions',
  },
  {
    title: 'Adventurous',
    subtitle: 'Spirit',
    img: adventureImg,
    ring: 'border-amber-500',
    tagline: 'Safaris, surf breaks & misty summits',
  },
  {
    title: 'Barefoot',
    subtitle: 'Luxury',
    img: luxuryImg,
    ring: 'border-emerald-600',
    tagline: 'Private villas & secluded golden coasts',
  },
]

export default function IntroSection() {
  const [activeIndex, setActiveIndex] = useState(2) // Start centered on "Authentic Ceylon"
  const [spread, setSpread] = useState(185)
  const [viewportMode, setViewportMode] = useState('desktop') // 'mobile' | 'tablet' | 'desktop'
  const total = journeys.length

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth
      if (w < 640) {
        setViewportMode('mobile')
        setSpread(132)
      } else if (w < 1024) {
        setViewportMode('tablet')
        setSpread(218)
      } else {
        setViewportMode('desktop')
        setSpread(185)
      }
    }
    updateViewport()
    window.addEventListener('resize', updateViewport, { passive: true })
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
    }
  }

  // Compute cyclic signed offset in range [-2, 2] for each card
  const getOffset = (idx) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section className="container py-16">
      {/* Journeys header */}
      <div className="mb-6 md:mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
          • The paths are many — you choose.
        </p>
        <h2 className="mt-2 text-4xl md:text-5xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          What’s your journey?
        </h2>
        <p className="mt-1 text-2xl font-serif text-slate-700 dark:text-slate-300">Your adventure. Your way.</p>
      </div>

      {/* Cyclic 3D Carousel with always-working Left / Right arrow buttons */}
      <div
        className="perspective-stage relative mx-auto max-w-6xl pt-2 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-3xl"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        role="region"
        aria-roledescription="carousel"
        aria-label="Choose your Sri Lanka journey style"
      >
        <div className="relative flex w-full items-center justify-center">
          <button
            type="button"
            aria-label="Previous journey"
            onClick={handlePrev}
            className="arrow-btn-3d absolute left-0 sm:left-2 top-[calc(50%-42px)] -translate-y-1/2 z-30 h-11 w-11 sm:h-12 sm:w-12 cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* 3D Stage */}
          <div className="relative mx-auto h-[340px] sm:h-[360px] w-full max-w-5xl py-4 overflow-x-clip overflow-y-visible">
            {journeys.map((j, idx) => {
              const offset = getOffset(idx)
              const absOffset = Math.abs(offset)
              const isCenter = offset === 0

              // Responsive 3D fan layout: 1 prominent card on mobile, 3 cleanly spaced on tablet, 5 on desktop
              const translateX = offset * spread
              const translateZ = -absOffset * 90
              const rotateY = -offset * (viewportMode === 'mobile' ? 10 : viewportMode === 'tablet' ? 8 : 16)
              const scale = isCenter
                ? viewportMode === 'desktop'
                  ? 1.12
                  : 1.04
                : absOffset === 1
                  ? viewportMode === 'tablet'
                    ? 0.82
                    : 0.86
                  : 0.72
              const opacity =
                viewportMode === 'mobile'
                  ? isCenter
                    ? 1
                    : absOffset === 1
                      ? 0.25
                      : 0
                  : viewportMode === 'tablet'
                    ? isCenter
                      ? 1
                      : absOffset === 1
                        ? 0.78
                        : 0
                    : isCenter
                      ? 1
                      : absOffset === 1
                        ? 0.82
                        : 0.45
              const zIndex = 20 - absOffset * 5

              return (
                <button
                  key={j.subtitle}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isCenter ? 'true' : undefined}
                  aria-label={`${j.title} ${j.subtitle}`}
                  className="group absolute left-1/2 top-1/2 w-48 cursor-pointer text-center focus:outline-none"
                  style={{
                    transform: `translate3d(calc(-50% + ${translateX}px), -50%, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                  }}
                >
                  <div className="relative inline-grid place-items-center">
                    <div
                      className={`aspect-square h-36 w-36 sm:h-40 sm:w-40 rounded-full p-1.5 transition-shadow duration-300 ${
                        isCenter
                          ? 'bg-white shadow-[0_24px_48px_-14px_rgba(15,23,42,0.38)] dark:bg-slate-800 dark:shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]'
                          : 'bg-white/75 shadow-[0_12px_24px_-12px_rgba(15,23,42,0.22)] dark:bg-slate-800/80'
                      }`}
                    >
                      <img
                        src={imgSrc(j.img)}
                        alt={`${j.title} ${j.subtitle}`}
                        className="h-full w-full aspect-square rounded-full object-cover"
                      />
                    </div>
                    <span
                      className={`pointer-events-none absolute -inset-1 rounded-full border-2 ${
                        isCenter ? 'border-sky-500 dark:border-sky-400' : j.ring
                      } border-dashed transition-transform duration-700 ${
                        isCenter ? 'scale-105 rotate-12' : 'opacity-60'
                      }`}
                    />
                    <span
                      className={`absolute -bottom-3.5 left-1/2 -translate-x-1/2 grid h-9 w-9 place-items-center rounded-full border-4 border-white shadow-md transition-colors dark:border-slate-950 ${
                        isCenter ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-current" />
                    </span>
                  </div>

                  <div className="mt-6">
                    <div
                      className={`font-semibold transition-colors ${
                        isCenter ? 'text-slate-900 dark:text-white text-base' : 'text-slate-700 dark:text-slate-300 text-sm'
                      }`}
                    >
                      {j.title}
                    </div>
                    <div
                      className={`text-xs uppercase tracking-wider font-semibold ${
                        isCenter ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {j.subtitle}
                    </div>
                    {isCenter && (
                      <p className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400 px-1">
                        {j.tagline}
                      </p>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            aria-label="Next journey"
            onClick={handleNext}
            className="arrow-btn-3d absolute right-0 sm:right-2 top-[calc(50%-42px)] -translate-y-1/2 z-30 h-11 w-11 sm:h-12 sm:w-12 cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Subtle dot indicators */}
        <div className="mt-2 flex items-center justify-center gap-2">
          {journeys.map((j, idx) => (
            <button
              key={j.subtitle}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${j.title} ${j.subtitle}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-sky-500 shadow-sm' : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mt-14">
        <h2 className="section-title text-slate-900 dark:text-slate-100">Sri Lanka Travel and Tourism</h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          <Link href="/destinations" className="text-sky-700 dark:text-sky-400 font-semibold hover:underline">
            Sri Lanka Travel and Tourism
          </Link>{' '}
          offers diverse experiences, from exploring ancient ruins and lush tea plantations to enjoying
          pristine beaches and vibrant wildlife. Discover rich cultural heritage, scenic landscapes, and
          warm hospitality on your unforgettable journey.
        </p>

        <h3 className="mt-10 text-3xl font-bold text-slate-900 dark:text-slate-100">Best Sri Lanka Travel and Tourism Tour Operator</h3>
        <p className="mt-3 tracking-wide text-sm font-semibold text-sky-700 dark:text-sky-400">
          SRI LANKA LUXURY HOLIDAY TOURS &amp; ITINERARY PACKAGES
        </p>

        <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          <strong>Sri Lanka Travel and Tourism</strong> is one of the leading romantic destinations in
          the whole world. The land of serendipity brings spiritual tranquility and a chance to
          rediscover oneself. The beauty of this tiny island is simply breath-taking.
        </p>
      </div>

      {/* Callouts row with illustration and 3D buttons */}
      <div className="mt-16 grid gap-10 md:grid-cols-2 md:items-center">
        <div className="flex justify-center">
          <img
            src={imgSrc(sketchMapImg)}
            alt="Travel sketch map of Sri Lanka"
            className="image-3d-frame max-w-md w-full rounded-2xl bg-white p-2 dark:bg-slate-900"
          />
        </div>
        <div>
          <p className="text-lg leading-8 max-w-2xl text-slate-700 dark:text-slate-300">
            Known for its enchanting ancient ruins, endless soft-sanded beaches, imposing mountains,
            colourful festivals, tempting water sports, dense wildlife, diverse ethnic groups and warm
            hospitality from local residents, Sri Lanka is bound to make you come back again.
          </p>
          <p className="mt-6 text-lg leading-8 max-w-2xl text-slate-700 dark:text-slate-300">
            Sri Lanka Travel and Tourism brings all of this for you right under your fingertips so you
            can discover the serene island for yourself. — Best time to visit Sri Lanka 2025
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 max-w-xl">
            <Link className="btn-blue" href="/tours">Find a Hotel</Link>
            <Link className="btn-amber" href="/tourpackages">Tour Package</Link>
            <Link className="btn-red" href="/plantrip">Car &amp; Driver</Link>
            <Link className="btn-blue" href="/contact">Get a Quote</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
