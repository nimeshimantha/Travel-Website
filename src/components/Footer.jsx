import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { FiArrowRight, FiPhone, FiMail } from 'react-icons/fi'
import sigiriyaThumb from '../assets/footerimg/sigirya rock.png'
import yalaThumb from '../assets/footerimg/yala.jpg'
import hikkaduwaThumb from '../assets/footerimg/hikkaduwa.jpg'
import wildlifeThumb from '../assets/footerimg/wildlifesl.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function SocialIcon({ label, href, children }) {
  return (
    <a
      aria-label={label}
      href={href}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-slate-200 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500 hover:text-white"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="mt-24">
      {/* Floating Modern Glass / Gradient CTA Card */}
      <div className="container relative z-10 -mb-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-500 px-6 py-8 text-white shadow-[0_28px_60px_-20px_rgba(2,132,199,0.55)] sm:px-8 sm:py-10 md:px-14 md:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
                Bespoke Island Concierge
              </span>
              <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                Plan Your <span className="font-serif italic font-normal">Sri Lanka Holiday</span> With Us
              </h3>
              <p className="mt-2 text-sm text-sky-50/90 md:text-base">
                Handcrafted itineraries across ancient kingdoms, misty tea hills, wildlife parks, and golden shores.
              </p>
            </div>
            <Link
              href="/tourpackages"
              className="group inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-sky-700 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto"
            >
              Find Tour Packages
              <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Dark Editorial Footer */}
      <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-24 text-slate-200">
        <div className="container grid gap-12 pb-14 pt-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-white">Sri Lanka Travels</h4>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Sri Lanka tourism offers a vibrant mix of culture, nature, and adventure. We craft
              tailored itineraries so you experience the island&apos;s finest moments effortlessly.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {[
                { src: sigiriyaThumb, alt: 'Sigiriya Rock' },
                { src: yalaThumb, alt: 'Yala National Park' },
                { src: hikkaduwaThumb, alt: 'Hikkaduwa Beach' },
                { src: wildlifeThumb, alt: 'Sri Lanka Wildlife' },
              ].map((img) => (
                <Link key={img.alt} href="/destinations" className="group overflow-hidden rounded-xl ring-1 ring-white/10">
                  <img
                    className="h-20 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={imgSrc(img.src)}
                    alt={img.alt}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Explore</h4>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
                <li><Link className="transition hover:text-sky-300" href="/">Home</Link></li>
                <li><Link className="transition hover:text-sky-300" href="/destinations">Destinations</Link></li>
                <li><Link className="transition hover:text-sky-300" href="/experiences">Experiences</Link></li>
                <li><Link className="transition hover:text-sky-300" href="/tours">Tours</Link></li>
                <li><Link className="transition hover:text-sky-300" href="/tourpackages">Packages</Link></li>
                <li><Link className="transition hover:text-sky-300" href="/plantrip">Plan Trip</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Information</h4>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
                <li><a className="transition hover:text-sky-300" href="#">Privacy</a></li>
                <li><a className="transition hover:text-sky-300" href="#">Terms</a></li>
                <li><a className="transition hover:text-sky-300" href="#">Visa Info</a></li>
                <li><a className="transition hover:text-sky-300" href="#">Climate</a></li>
                <li><a className="transition hover:text-sky-300" href="#">FAQ</a></li>
                <li><Link className="transition hover:text-sky-300" href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Connect</h4>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Follow us for curated travel stories, seasonal guides, and exclusive Sri Lanka holiday offers.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <SocialIcon label="Facebook" href="#"><FaFacebookF /></SocialIcon>
              <SocialIcon label="Instagram" href="#"><FaInstagram /></SocialIcon>
              <SocialIcon label="X" href="#"><FaXTwitter /></SocialIcon>
              <SocialIcon label="LinkedIn" href="#"><FaLinkedinIn /></SocialIcon>
              <SocialIcon label="YouTube" href="#"><FaYoutube /></SocialIcon>
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Contact</h4>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-sky-400">
                  <FiPhone className="h-3.5 w-3.5" />
                </span>
                +94 777 483 111
              </p>
              <p className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-sky-400">
                  <FiMail className="h-3.5 w-3.5" />
                </span>
                info@srilankatravels.com
              </p>
            </div>
            <h5 className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Highlights</h5>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link className="transition hover:text-sky-300" href="/destinations">Sigiriya Lion Rock</Link></li>
              <li><Link className="transition hover:text-sky-300" href="/destinations">Yala National Park</Link></li>
              <li><Link className="transition hover:text-sky-300" href="/destinations">Ella &amp; Tea Country</Link></li>
              <li><Link className="transition hover:text-sky-300" href="/destinations">Galle Fort &amp; South Coast</Link></li>
            </ul>
          </div>
        </div>

        <div className="container flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Sri Lanka Travels. All rights reserved.</span>
          <span>Crafted for unforgettable island journeys</span>
        </div>
      </div>
    </footer>
  )
}
