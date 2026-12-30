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
      <nav className="container flex items-center justify-between py-3.5">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-wide">
          <img
            src={logoSrc}
            alt="Logo"
            className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          />
          <span className="font-serif text-lg font-semibold">Sri Lanka Travels</span>
        </Link>

        {/* Mobile Controls: Dark mode toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 shadow-sm transition hover:border-sky-400 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:border-sky-400 dark:hover:bg-slate-700 cursor-pointer"
          >
            {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10 transition"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            </svg>
          </button>
        </div>

        {/* Desktop Nav + Dark Mode Toggle right next to CONTACT US */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to)
            return (
              <li key={item.to}>
                <Link
                  href={item.to}
                  className={`relative py-1 transition-all duration-200 hover:text-sky-600 dark:hover:text-sky-400 ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400 font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-sky-500'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 shadow-sm transition-all duration-200 hover:scale-105 hover:border-sky-400 hover:text-sky-600 hover:ring-2 hover:ring-sky-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:border-amber-300/60 dark:hover:bg-slate-700 dark:hover:ring-amber-300/20 cursor-pointer"
            >
              {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
            </button>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-lg shadow-lg dark:border-slate-800 dark:bg-slate-900/95">
          <ul className="container py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to)
              return (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-slate-800 dark:hover:text-sky-400 ${
                      isActive
                        ? 'bg-sky-50 text-sky-600 dark:bg-slate-800 dark:text-sky-400'
                        : 'text-slate-800 dark:text-slate-200'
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
