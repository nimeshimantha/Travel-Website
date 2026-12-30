export default function AboutUsSection() {
  return (
    <section className="container py-20">
      <div className="perspective-stage grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Left: Big stacked typography with subtle 3D depth */}
        <div className="card-3d rounded-3xl bg-gradient-to-br from-white via-sky-50/60 to-emerald-50/50 p-8 sm:p-10 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/60">
          <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-sky-600 dark:text-sky-400">
            SRI LANKA IS BACK!
          </p>
          <p className="mt-4 text-6xl sm:text-7xl md:text-8xl font-extrabold leading-none text-slate-900 drop-shadow-sm dark:text-white">
            LOVE SRI
          </p>
          <p className="text-6xl sm:text-7xl md:text-8xl font-extrabold leading-none text-slate-900 drop-shadow-sm dark:text-white">
            LANKA
          </p>
        </div>

        {/* Right: Content */}
        <div className="p-2">
          <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800 shadow-sm dark:bg-amber-500/20 dark:text-amber-300">
            Global Recognition
          </span>
          <h3 className="mt-4 text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
            Sri Lanka bags Gold – Wanderlust Awards
          </h3>
          <p className="mt-5 text-lg leading-8 text-slate-700 dark:text-slate-200">
            Sri Lanka named “<em>Most Desirable Island in the World</em>” by Wanderlust UK
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Sri Lanka has been voted the Most Desirable Island in the World at the
            <span className="text-sky-700 dark:text-sky-400 font-semibold"> Wanderlust Reader Travel Awards 2024</span> in the UK. Considered one of the most thrilling
            turnarounds, Sri Lanka has risen from eighth place last year to claim the Gold award reaffirming the island’s captivating
            appeal and diverse offerings, as recognized by over 200,000 passionate travelers who voted for their favorite destinations.
          </p>

          <a
            href="#about"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-slate-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            About Us
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
