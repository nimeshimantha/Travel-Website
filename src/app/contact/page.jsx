'use client'

import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { countries } from '../../data/countries'

export default function ContactPage() {
  const [result, setResult] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    setResult('Sending...')
    const formData = new FormData(event.target)
    formData.append(
      'access_key',
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'f4f1db96-6d0e-4478-90af-2af1fb80f153'
    )

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (data.success) {
        setResult('Form submitted successfully')
        event.target.reset()
      } else {
        setResult('Error sending form. Please try again.')
      }
    } catch {
      setResult('Network error. Please try again.')
    }
  }

  return (
    <main className="container py-16 md:py-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_30px_70px_-24px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900">
        <div className="grid lg:grid-cols-5">
          {/* Left Concierge Info Panel */}
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 p-6 text-white sm:p-10 lg:col-span-2 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="relative">
              <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200">
                24/7 Concierge
              </span>
              <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Let&apos;s craft your dream escape
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Tell us your preferred dates, interests, and pace. Our local Sri Lanka specialists
                will reply with a personalized itinerary.
              </p>

              <div className="mt-10 space-y-5 text-sm">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                    <FiPhone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Phone / WhatsApp</div>
                    <div className="font-medium text-white">+94 777 483 111</div>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Email</div>
                    <div className="font-medium text-white">info@srilankatravels.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                    <FiMapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Head Office</div>
                    <div className="font-medium text-white">Colombo, Sri Lanka</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel (Exact Web3Forms Logic Preserved) */}
          <div className="p-6 sm:p-10 lg:col-span-3 lg:p-12">
            <span className="eyebrow">Send a Message</span>
            <h2 className="mt-2.5 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Contact us
            </h2>
            <form onSubmit={onSubmit} className="mt-7 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Your Name
                  </span>
                  <input className="input" name="name" placeholder="Jane Doe" required />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email Address
                  </span>
                  <input type="email" name="email" className="input" placeholder="jane@example.com" required />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Country
                </span>
                <select className="input" name="country" id="country" aria-label="Your country" defaultValue="" required>
                  <option value="" disabled>
                    Select your country
                  </option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Message
                </span>
                <textarea
                  className="input min-h-36 resize-y"
                  name="message"
                  placeholder="Share your preferred travel dates, destinations, and group size..."
                  required
                />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn-blue min-h-[44px] w-full gap-2 px-7 py-3 text-sm sm:w-fit cursor-pointer">
                  <FiSend className="h-4 w-4" />
                  Send Inquiry
                </button>
                {result && (
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {result}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
