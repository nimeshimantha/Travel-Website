import './globals.css'
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
import { ThemeProvider } from '../components/ThemeProvider'
import ScrollToTop from '../components/ScrollToTop'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  title: 'Sri Lanka Travels',
  description: 'Explore Sri Lanka’s destinations, wildlife, culture, beaches, and bespoke luxury holiday tours.',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-[#fafaf9] font-sans text-slate-900 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>
          <ScrollToTop />
          <CustomCursor />
          <Navbar />
          <div className="pt-16">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
