'use client'

import { useState, useMemo } from 'react'
import { FiArrowRight, FiMapPin, FiCalendar, FiX } from 'react-icons/fi'
import { SRI_LANKA_PLACES } from '../data/sriLankaPlaces'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function Card({ item, onSelect }) {
  return (
    <article className="card-3d group flex flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imgSrc(item.image)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        <span
          className="absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-950 shadow-sm"
          style={{ backgroundColor: item.color }}
        >
          {item.category}
        </span>
        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 text-[11px] font-medium text-white/95">
          <FiMapPin className="h-3 w-3" />
          {item.province.replace(' Province', '')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
          {item.name}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <FiCalendar className="h-3.5 w-3.5 text-sky-500" />
          Best time: {item.bestTime}
        </p>
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
          {item.description}
        </p>
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sky-700 transition hover:text-sky-500 dark:text-sky-400 cursor-pointer"
        >
          Read More
          <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  )
}

export default function DestinationsGrid() {
  const [selectedProvince, setSelectedProvince] = useState('All')
  const [activePlace, setActivePlace] = useState(null)

  const provinces = useMemo(() => {
    const unique = Array.from(new Set(SRI_LANKA_PLACES.map((p) => p.province)))
    return ['All', ...unique.sort()]
  }, [])

  const filtered = useMemo(() => {
    if (selectedProvince === 'All') return SRI_LANKA_PLACES
    return SRI_LANKA_PLACES.filter((p) => p.province === selectedProvince)
  }, [selectedProvince])

  return (
    <section className="container py-10">
      {/* Sleek Province Filter Pills */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
        {provinces.map((prov) => (
          <button
            key={prov}
            type="button"
            onClick={() => setSelectedProvince(prov)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              selectedProvince === prov
                ? 'bg-sky-600 text-white shadow-[0_10px_22px_-8px_rgba(2,132,199,0.55)] -translate-y-0.5'
                : 'border border-slate-200/90 bg-white text-slate-700 shadow-sm hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300'
            }`}
          >
            {prov === 'All' ? `All (${SRI_LANKA_PLACES.length})` : prov.replace(' Province', '')}
          </button>
        ))}
      </div>

      {/* Modern Elevated Grid */}
      <div className="perspective-stage grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((it) => (
          <Card key={it.id} item={it} onSelect={setActivePlace} />
        ))}
      </div>

      {/* Destination Detail Modal */}
      {activePlace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePlace(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:border dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full overflow-hidden">
              <img
                src={imgSrc(activePlace.image)}
                alt={activePlace.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePlace(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur transition hover:bg-white hover:text-slate-900 cursor-pointer"
              >
                <FiX className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span
                  className="inline-block rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-950"
                  style={{ backgroundColor: activePlace.color }}
                >
                  {activePlace.category}
                </span>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold">{activePlace.name}</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activePlace.description}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-xs dark:bg-slate-800/75">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Province</span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">{activePlace.province}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Best Time</span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">{activePlace.bestTime}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Region</span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">{activePlace.region}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Coordinates</span>
                  <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white">
                    {activePlace.lat.toFixed(4)}°N, {activePlace.lng.toFixed(4)}°E
                  </p>
                </div>
              </div>
              {activePlace.highlights?.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Top Highlights
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activePlace.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-200"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePlace(null)}
                  className="btn-blue px-6 py-2.5 text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
