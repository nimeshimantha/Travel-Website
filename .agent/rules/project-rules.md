# Sri Lanka Travels — Project Rules & Architecture Guidelines

These global rules apply to **all** agents working in the `Sri Lanka Travels` repository.

## 1. Current Tech Stack (Verified from `package.json`)
- **Framework:** Next.js `^16.5.3` (App Router, Turbopack)
- **UI Library:** React `^19.1.1` / React DOM `^19.1.1`
- **Styling:** Tailwind CSS `^4.1.13` via `@tailwindcss/postcss` (`postcss.config.mjs`)
- **Fonts:** `Plus Jakarta Sans` (display/headings), `Playfair Display` (serif accents), `Inter` (body) via `next/font/google` in `src/app/layout.jsx`
- **3D Graphics:** Three.js `^0.188.0` (vanilla Three.js inside a `'use client'` component)
- **Icons:** `react-icons` `^5.5.0`
- **Form Backend:** Web3Forms (`https://api.web3forms.com/submit`)
- **Linting:** ESLint `^9.36.0` (`eslint.config.js`)

## 2. Repository Structure
```text
src/
├── app/
│   ├── globals.css              # Tailwind v4, @custom-variant dark, design tokens, 3D utilities
│   ├── layout.jsx               # Root layout (fonts, ThemeProvider, ScrollToTop, Navbar, Footer)
│   ├── page.jsx                 # Home (10 vertical sections)
│   ├── destinations/page.jsx    # 45 destinations across 9 provinces
│   ├── experiences/page.jsx     # Curated experiences grid
│   ├── tours/page.jsx           # Tours showcase & island stats
│   ├── tourpackages/page.jsx    # Featured tour packages (redirects from /tuorpackages & /tuorpackage)
│   ├── plantrip/page.jsx        # Plan Your Trip landing page
│   └── contact/page.jsx         # Web3Forms split-card inquiry form
├── components/                  # Reusable UI, sections, & client providers
├── data/
│   ├── sriLankaPlaces.js        # 45 real destinations, coastline polygon, & 4 time-of-day themes
│   └── countries.js             # 195-country dropdown array
└── assets/                      # Local images (always import via ES modules)
```

## 3. Core Architectural Rules
1. **App Router & `'use client'` Boundaries**
   - Default to Server Components for static content and metadata.
   - Add `'use client'` only when using React hooks, event handlers, `window`/`document`/`localStorage`, `IntersectionObserver`, or WebGL.
   - Keep `SriLanka3DMap.jsx` loaded via `next/dynamic(..., { ssr: false })` inside `src/components/Hero.jsx`.
2. **Image Bundling Rule**
   - **Never** use raw string paths like `'src/assets/...'` or Windows backslashes.
   - Always import local images via ES modules and unwrap Next.js `StaticImageData` safely:
     ```js
     const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')
     ```
   - `next.config.mjs` uses `images: { unoptimized: true }`.
3. **Brand Theme & Dark Mode Rule**
   - Primary brand accent: **blue / sky** (`sky-600` / `sky-500` / `sky-400`). Avoid introducing inconsistent pink/rose accents for primary eyebrows or active states.
   - Tailwind v4 class-based dark mode is enabled via `@custom-variant dark (&:where(.dark, .dark *));` in `src/app/globals.css`.
   - Every visible component must maintain crisp contrast in **both Light Mode (default) and Dark Mode**.
   - Avoid using `.card-3d` on elements that need custom gradient backgrounds in Light Mode, because `.card-3d` defines an unlayered `background:` rule that overrides Tailwind utility classes. Use `.card-3d-subtle` or explicit Tailwind utilities instead.
4. **Routing & Legacy Redirects**
   - Use `next/link` (`href=`) and `usePathname` from `next/navigation` (never `react-router-dom`).
   - Preserve permanent redirects in `next.config.mjs`: `/tuorpackages` and `/tuorpackage` → `/tourpackages`.
5. **Protected Interactive Features (Do Not Break)**
   - **Hero 3D Sri Lanka Map** (`src/components/SriLanka3DMap.jsx`): upright flat slab, subtle regional world map backdrop, circular photo-thumbnail markers, bottom-right Destination Preview Card (`Explore →`), 360° drag-to-rotate controls, idle float/auto-orbit with interaction pause, and automatic Morning/Afternoon/Evening/Night mood system.
   - **“What’s your journey?” Carousel** (`src/components/IntroSection.jsx`): cyclic 3D 5-card slider, unclipped circular images, balanced vertical spacing, centered `<` / `>` arrows, keyboard navigation, and pagination dots.
   - **Light/Dark Toggle** (`src/components/Navbar.jsx` + `src/components/ThemeProvider.jsx`): positioned immediately to the right of `CONTACT US`, persisted via `localStorage`.
   - **Scroll-to-Top** (`src/components/ScrollToTop.jsx`): resets scroll position on route change and browser refresh (`scrollRestoration = 'manual'`).
   - **Contact Form** (`src/app/contact/page.jsx`): Web3Forms submission with `countries.js` dropdown.
6. **Minimal Scope & Verification**
   - Modify only the files required by the user's task.
   - Never break `prefers-reduced-motion` accessibility.
   - Always finish code changes by running `npm run build` and confirming exit code `0`.
