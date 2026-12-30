import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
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
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-sky-500 hover:border-sky-400"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="mt-24">
      {/* CTA banner */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 text-white shadow-[0_-10px_30px_-15px_rgba(2,132,199,0.45)]">
        <div className="container flex flex-col gap-4 items-center justify-between py-9 md:flex-row">
          <h3 className="text-2xl md:text-3xl font-semibold drop-shadow-sm">
            Plan Your <span className="italic">Sri Lanka Holiday Tour</span> With Us
          </h3>
          <Link
            href="/tourpackages"
            className="inline-flex items-center rounded-xl bg-white text-sky-700 font-semibold px-5 py-2.5 shadow-[0_12px_24px_-10px_rgba(15,23,42,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 active:translate-y-0"
          >
            Find Tour Packages
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-200">
        <div className="container grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <h4 className="text-lg font-semibold">Sri Lanka Travel</h4>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              Sri Lanka tourism offers a vibrant mix of culture, nature, and adventure. As a travel agent, we provide
              tailored itineraries, ensuring you experience the island&apos;s best.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { src: sigiriyaThumb, alt: 'Sigiriya Rock' },
                { src: yalaThumb, alt: 'Yala National Park' },
                { src: hikkaduwaThumb, alt: 'Hikkaduwa Beach' },
                { src: wildlifeThumb, alt: 'Sri Lanka Wildlife' },
              ].map((img) => (
                <Link key={img.alt} href="/destinations" className="group overflow-hidden rounded-lg shadow-md">
                  <img
                    className="h-20 w-full object-cover transition-transform duration-300 group-hover:scale-110"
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
              <h4 className="text-lg font-semibold">Sri Lanka Travel</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><Link className="hover:text-sky-300 transition" href="/">Home</Link></li>
                <li><Link className="hover:text-sky-300 transition" href="/#about">About Us</Link></li>
                <li><a className="hover:text-sky-300 transition" href="#">Privacy</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Disclaimer</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Copyright</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Terms</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Refund</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold">Tour Packages</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><a className="hover:text-sky-300 transition" href="#">Map</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Climate</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Events</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Facts</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Visa</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Photos</a></li>
                <li><a className="hover:text-sky-300 transition" href="#">Advertising</a></li>
                <li><Link className="hover:text-sky-300 transition" href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-lg font-semibold">Social Media</h4>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              Follow us to get the latest news about Tour packages and offers via our social media.
            </p>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              Get in the social swing and connect with best travel agent in Sri Lanka to explore this beautiful island.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <SocialIcon label="Facebook" href="#"><FaFacebookF /></SocialIcon>
              <SocialIcon label="Instagram" href="#"><FaInstagram /></SocialIcon>
              <SocialIcon label="X" href="#"><FaXTwitter /></SocialIcon>
              <SocialIcon label="LinkedIn" href="#"><FaLinkedinIn /></SocialIcon>
              <SocialIcon label="YouTube" href="#"><FaYoutube /></SocialIcon>
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-lg font-semibold">Sri Lanka Travels</h4>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              Sri Lanka is one of the leading romantic destinations in the whole world.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li><a className="hover:text-sky-300 transition" href="#">Best time to visit Sri Lanka 2025</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Things to do in Sri Lanka 2025</a></li>
            </ul>
            <h5 className="mt-6 font-semibold">Useful Links</h5>
            <ul className="mt-2 space-y-2 text-sm text-slate-400">
              <li><a className="hover:text-sky-300 transition" href="#">Elephant Orphanage Sri Lanka</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Sri Lanka Safari Tours</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Sri Lanka Whale Watching</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Sri Lanka Yala Park</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Sri Lanka Colombo</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Sri Lanka Two Week Itinerary</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Culture of Sri Lanka</a></li>
              <li><a className="hover:text-sky-300 transition" href="#">Ceylon Nuwaraeliya</a></li>
            </ul>
            <div className="mt-6 text-sm text-slate-300">
              <p>+94 777 483 111</p>
              <p>info@srilankatravels.com</p>
            </div>
          </div>
        </div>

        <div className="container border-t border-white/10 py-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} — Sri Lanka Travels. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
