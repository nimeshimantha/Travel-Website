import { Link } from 'react-router-dom'
import SriLanka3DMap from './SriLanka3DMap'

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
            <Link to="/destinations" className="btn-blue">See destinations</Link>
            <Link to="/tours" className="btn-secondary">View tours</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
