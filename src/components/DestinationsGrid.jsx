'use client'

import { useState, useMemo } from 'react'
import { SRI_LANKA_PLACES } from '../data/sriLankaPlaces'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function Dot({ color = '#ec4899' }) {
  return (
    <span
      className="inline-block h-2 w-2 rounded-full align-middle mr-2"
      style={{ backgroundColor: color }}
    />
  )
}

function Card({ item, onSelect }) {
  return (
    <article className="card-3d group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imgSrc(item.image)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950 shadow"
          style={{ backgroundColor: item.color }}
        >
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          {item.name}
        </h3>
        <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Dot color={item.color} />
          {item.province} • Best time: {item.bestTime}
        </p>
        <p className="mt-4 text-sm text-slate-700 dark:text-slate-300 leading-7 line-clamp-3">{item.description}</p>
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 transition hover:text-sky-500 dark:hover:text-sky-300 cursor-pointer"
        >
          Read More <span>▸</span>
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
      {/* Province Filter Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {provinces.map((prov) => (
          <button
            key={prov}
            type="button"
            onClick={() => setSelectedProvince(prov)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              selectedProvince === prov
                ? 'bg-sky-600 text-white shadow-md -translate-y-0.5'
                : 'bg-white text-slate-700 border border-slate-200 shadow-sm hover:border-sky-300 hover:text-sky-700 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700 dark:hover:border-sky-400 dark:hover:text-sky-300'
            }`}
          >
            {prov === 'All' ? `All (${SRI_LANKA_PLACES.length})` : prov.replace(' Province', '')}
          </button>
        ))}
      </div>

      {/* 3D Cards Grid */}
      <div className="perspective-stage grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((it) => (
          <Card key={it.id} item={it} onSelect={setActivePlace} />
        ))}
      </div>

      {/* Destination Detail Modal */}
      {activePlace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePlace(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900 dark:border dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={imgSrc(activePlace.image)}
                alt={activePlace.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActivePlace(null)}
                aria-label="Close modal"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/65 text-white transition hover:bg-white hover:text-slate-900"
              >
                ✕
              </button>
              <div className="absolute bottom-3 left-5 right-5 text-white">
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950"
                  style={{ backgroundColor: activePlace.color }}
                >
                  {activePlace.category}
                </span>
                <h3 className="mt-1 text-3xl font-serif font-semibold">{activePlace.name}</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{activePlace.description}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/80">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Province</span>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{activePlace.province}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Best Time to Visit</span>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{activePlace.bestTime}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Region</span>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{activePlace.region}</p>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Coordinates</span>
                  <p className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {activePlace.lat.toFixed(4)}°N, {activePlace.lng.toFixed(4)}°E
                  </p>
                </div>
              </div>
              {activePlace.highlights?.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Top Highlights
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activePlace.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 border border-sky-200/70 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30"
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
                  className="btn-blue rounded-xl px-5 py-2 text-sm"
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
