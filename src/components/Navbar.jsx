'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from './ThemeProvider'
import logo from '../assets/logo.png'

const navItems = [
  { to: '/', label: 'HOME' },
  { to: '/destinations', label: 'DESTINATIONS' },
  { to: '/experiences', label: 'EXPERIENCES' },
  { to: '/tours', label: 'TOURS' },
  { to: '/contact', label: 'CONTACT US' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const logoSrc = typeof logo === 'string' ? logo : logo.src

  return (
    <header className="glass-3d fixed inset-x-0 top-0 z-50 text-slate-900 transition-colors duration-300 dark:text-slate-100">
      <nav className="container flex items-center justify-between py-3">
        <Link href="/" className="group flex items-center gap-2.5">
          <img
            src={logoSrc}
            alt="Sri Lanka Travels Logo"
            className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight">Sri Lanka Travels</span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
              Luxury Island Journeys
            </span>
          </div>
        </Link>

        {/* Mobile & Tablet Controls (< lg) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm transition hover:border-sky-400 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-amber-300 dark:hover:border-sky-400 cursor-pointer"
          >
            {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-slate-900/5 dark:hover:bg-white/10 transition"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d={open ? 'M6 18L18 6M6 6l12 12' : 'M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h16.5'} />
            </svg>
          </button>
        </div>

        {/* Desktop Nav + Dark Mode Toggle right next to CONTACT US (lg+) */}
        <ul className="hidden lg:flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em]">
          {navItems.map((item) => {
            const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to)
            return (
              <li key={item.to}>
                <Link
                  href={item.to}
                  className={`relative rounded-full px-3.5 py-2 transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500/12 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300'
                      : 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-white'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li className="ml-2 pl-2 border-l border-slate-200/80 dark:border-slate-700/80">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm transition-all duration-200 hover:scale-105 hover:border-sky-400 hover:text-sky-600 hover:ring-4 hover:ring-sky-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-amber-300 dark:hover:border-amber-300/60 dark:hover:ring-amber-300/15 cursor-pointer"
            >
              {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
            </button>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl shadow-xl dark:border-slate-800 dark:bg-slate-950/95">
          <ul className="container py-4 space-y-1.5">
            {navItems.map((item) => {
              const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to)
              return (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold tracking-wide transition ${
                      isActive
                        ? 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80'
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
