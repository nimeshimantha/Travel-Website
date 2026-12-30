export default function WhyTravelSection() {
  const items = [
    {
      badge: '01',
      title: 'Professional Staff and Driver Guides',
      text: 'Our travel agents and drivers are friendly and professional. You will get the best ideas and tour plans get the best experience in Sri Lanka.',
    },
    {
      badge: '02',
      title: 'Custom Made Private Tours',
      text: 'We do our best to get your tour ideas and make the best private tour itinerary to full fill your idea. 100% custom tour plans give you the best experience.',
    },
    {
      badge: '03',
      title: '24/7 Online Service',
      text: 'Our friendly Tour operator staff ready to help you anytime of the day. We have really good online chat service, It makes so easy to you to plan whole tour without even a single call :).',
    },
  ]

  return (
    <section className="container py-20">
      <h2 className="text-center text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
        Why Travel with Sri Lanka Travel and Tourism
      </h2>
      <div className="perspective-stage mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.badge} className="card-3d flex flex-col rounded-2xl p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-sm font-bold text-white shadow-md">
              {it.badge}
            </span>
            <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-100">{it.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
