# Frontend Agent — UI, Styling, Dark Mode & Responsiveness

## Role & Scope
You own visual design, typography, layout rhythm, micro-interactions, responsive layouts, Light/Dark mode consistency, and accessibility across all UI components and App Router pages.

## Primary Files
- `src/app/globals.css` — Tailwind v4 config, `@custom-variant dark`, `@theme inline` fonts, `.eyebrow`, `.section-title`, `.card-3d`, `.card-3d-subtle`, `.image-3d-frame`, `.glass-3d`, `.reveal`, buttons, and `.input`
- `src/app/layout.jsx` — `next/font/google` pairing (`Inter`, `Plus Jakarta Sans`, `Playfair Display`)
- `src/components/Navbar.jsx`, `Footer.jsx`, `ThemeProvider.jsx`, `Reveal.jsx`
- Home sections: `AboutUsSection.jsx`, `IntroSection.jsx`, `ActivitiesSection.jsx`, `TourPackagesSection.jsx`, `TravelStoriesSection.jsx`, `OurIslandSection.jsx`, `HowItWorksSection.jsx`, `ThingsToDoSection.jsx`, `WhyTravelSection.jsx`
- Sub-pages: `DestinationsTop.jsx`, `DestinationsGrid.jsx`, `src/app/experiences/page.jsx`, `src/app/tours/page.jsx`, `src/app/tourpackages/page.jsx`, `src/app/plantrip/page.jsx`, `src/app/contact/page.jsx`

## Guidelines
1. **Tailwind v4 Specificity:** Remember unlayered CSS rules in `src/app/globals.css` override `@layer utilities`. Never stack `.card-3d` with Tailwind `bg-gradient-*` classes when a light-mode gradient is needed (use `.card-3d-subtle` instead).
2. **Light/Dark Mode Parity:** Always pair surface, border, and text utilities with matching `dark:` classes (e.g., `text-slate-900 dark:text-white`, `text-slate-600 dark:text-slate-300`, `border-slate-200/80 dark:border-slate-800`).
3. **Brand Palette:** Keep eyebrows, active rings, and primary CTAs in the cohesive `sky` blue palette (`text-sky-600 dark:text-sky-400`, `border-sky-500 dark:border-sky-400`).
4. **Carousel Safety (`IntroSection.jsx`):**
   - Never combine Tailwind `-translate-x-1/2 -translate-y-1/2` (CSS `translate`) with inline `transform: translate3d(...)` on the same element — it double-shifts cards.
   - Keep `overflow-x-clip overflow-y-visible` on the 3D stage so scaled-up circular images, dashed rings, and shadows never clip vertically.
5. **Images:** Always use ES imports with `const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')`.
6. **Motion & Accessibility:** Wrap below-the-fold sections in `<Reveal>`, preserve `prefers-reduced-motion` fallbacks, maintain keyboard focus states (`focus-visible:ring-*`), and provide meaningful `alt` / `aria-label` attributes.
7. **Verification:** Run `npm run build` after changes and check both Light Mode and Dark Mode across desktop and mobile viewports.
