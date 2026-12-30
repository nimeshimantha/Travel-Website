<div align="center">

# 🌴 Sri Lanka Travels

**Where Dreams Take Flight** — A luxury editorial travel experience showcasing Sri Lanka’s heritage, wildlife, highlands, and golden coasts with an interactive **3D Sri Lanka Map**, built on **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, and **Three.js**.

[![GitHub Repository](https://img.shields.io/badge/GitHub-Travel--Website-181717?style=for-the-badge&logo=github)](https://github.com/nimeshimantha/Travel-Website)
[![GitHub Stars](https://img.shields.io/github/stars/nimeshimantha/Travel-Website?style=for-the-badge&logo=github&color=0ea5e9)](https://github.com/nimeshimantha/Travel-Website/stargazers)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/nimeshimantha/Travel-Website?style=for-the-badge&color=10b981)](https://github.com/nimeshimantha/Travel-Website/commits/main)

<br />

### 🛠️ Built With

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.188-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PostCSS](https://img.shields.io/badge/PostCSS-8.5-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white)
![React Icons](https://img.shields.io/badge/React_Icons-5.5-E91E63?style=for-the-badge&logo=react&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9.36-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Web3Forms](https://img.shields.io/badge/Web3Forms-Contact_API-4F46E5?style=for-the-badge&logo=maildotru&logoColor=white)

</div>

---

## ✨ Key Features

- **Interactive 3D Sri Lanka Map (`Hero`)**
  - Clean upright flat extruded Sri Lanka silhouette rendered client-side with **Three.js** (`ssr: false` via `next/dynamic`).
  - Subtle **regional South Asia / Indian Ocean backdrop** showing Southern India, Maldives, Bay of Bengal, Arabian Sea, Andaman Islands, and latitude/longitude graticule lines.
  - **Circular photo-thumbnail destination markers** projected at 60fps directly onto the island surface (`15 Highlights` view by default with a one-click toggle to reveal **all 45 destinations**).
  - Full **360° drag-to-rotate & scroll zoom** (`OrbitControls` with damping), drag-safe marker clicks, and **gentle ambient idle float + slow auto-orbit** that pauses smoothly on drag/hover/selection and respects `prefers-reduced-motion`.
  - Anchored right-side glassmorphic **Destination Preview Card** showing photo banner, category & province badges, best time to visit, coordinates, and **`Explore →`** detail drawer.

- **Automatic Local Time-of-Day Atmosphere**
  - Detects the user's local hour (`Morning`, `Afternoon`, `Evening`, `Night`) and re-checks every 60 seconds.
  - Smoothly transitions sky shader gradients, directional sunlight/moonlight, fog, ocean colors, regional map tint, stars, and marker glow — with an interactive bottom-right **`Live`** preview toggle.

- **Modern Luxury Editorial UI**
  - Refined `next/font/google` pairing (**`Plus Jakarta Sans`** headings, **`Playfair Display`** serif accents, **`Inter`** body).
  - Floating frosted-glass navbar, bento-style full-bleed activity cards, floating duration pills on tour packages, full-bleed editorial story grid, vertical timeline planning stepper, overlapping gradient Footer CTA card, and scroll-triggered `<Reveal />` fade-up micro-interactions.
  - Unified **sky-blue brand palette** across sections (`IntroSection`, `OurIslandSection`, `AboutUsSection`, etc.).

- **Site-Wide Light / Dark Mode System**
  - Powered by **Tailwind CSS v4** class-based dark mode (`@custom-variant dark (&:where(.dark, .dark *));`) with smooth color transitions.
  - Accessible Sun/Moon toggle next to **`CONTACT US`** in the navbar (and beside the mobile menu button), persisted via `localStorage`.
  - Crisp, verified contrast across all cards and sections in both themes — including the **Wanderlust Gold Award 2024 ("Love Sri Lanka")** card.

- **Custom Luxury Cursor (`CustomCursor`)**
  - Desktop-only two-part trailing sky-blue cursor (crisp inner dot + `lerp` inertia outer ring).
  - Context-aware hover states: expands over links/buttons/cards, switches to a frosted **`DRAG`** ring over the 3D map canvas, and fades out gracefully inside form inputs/textareas/selects so native I-beam cursors remain clear.
  - Automatically disabled on touch/coarse-pointer devices and when `prefers-reduced-motion: reduce` is enabled.

- **“What’s Your Journey?” Cyclic 3D Carousel (`IntroSection`)**
  - Full unclipped circular journey images, sky-blue eyebrow & active dashed ring, centered `<` / `>` arrow buttons aligned to the image centers, pagination dots, and keyboard Left/Right navigation.
  - Responsive card density: **1 prominent card** on mobile, **3 cleanly spaced cards** on tablet, and the **full 5-card centered fan** on desktop.

- **Fully Responsive Across Mobile, Tablet & Desktop**
  - Mobile/tablet Hero stacks cleanly vertically: **Headline & Subtitle → Interactive 3D Sri Lanka Map → `See destinations` & `View tours` buttons below the map** (zero overlap).
  - Tablet-tuned carousel spread (`218px`), responsive `lg:` navbar breakpoint with glassmorphic mobile drawer (`min-h-[44px]` touch targets), `16px` mobile inputs to avoid iOS zoom, and zero horizontal overflow.

- **Smooth UX, Data & Contact Form**
  - **Automatic Scroll-to-Top** on every route navigation and browser refresh (`window.history.scrollRestoration = 'manual'`).
  - **45 real Sri Lankan travel destinations** across all 9 provinces (`src/data/sriLankaPlaces.js`) with interactive province filtering and detail modals.
  - **Web3Forms Inquiry Form** inside a sleek split-card layout with a **195-country** dropdown (`src/data/countries.js`).

- **Multi-Agent Workflow (`.agent/`)**
  - Includes `.agent/rules/project-rules.md` and specialized sub-agent guides (`planner`, `frontend`, `backend`, `map-3d`, `qa`, `security`) tailored to this Next.js 16 + Three.js + Tailwind v4 stack for fast, safe, consistent future development.

---

## 🧭 Pages & Routes

| Route | Purpose | Key Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | 3D Sri Lanka Map Hero, Wanderlust Gold Award 2024 split card, cyclic 3D journey carousel, bento activities grid, 14-day packages, travel stories, Our Island map, vertical timeline stepper, Things To Do map, and Why Travel icon cards |
| `/destinations` | **Destinations** | Filterable grid of **45 real destinations across all 9 provinces** with detail modal |
| `/experiences` | **Experiences** | Full-bleed curated experience cards with category pills, hover arrows, and pagination |
| `/tours` | **Tours** | Bespoke tour showcase, Sigiriya split feature, CTA to Plan Trip, and island stat cards |
| `/tourpackages` | **Tour Packages** | Featured packages (*Classic Mini Tour*, *Best of Sri Lanka*, *Scenic Sri Lanka*, *Ultimate Sri Lanka*) with duration pills — legacy `/tuorpackages` & `/tuorpackage` paths redirect here automatically |
| `/plantrip` | **Plan Your Trip** | Personalized travel planner landing page |
| `/contact` | **Contact Us** | Split-card concierge panel + Web3Forms inquiry form with 195-country select |

---

## 📁 Project Structure

```text
Travel-Website/
├── .agent/                       # Multi-agent rules & specialized sub-agent definitions
│   ├── rules/
│   │   └── project-rules.md      # Global architecture, conventions & protected features
│   └── agents/
│       ├── planner.md            # Feature planning & task coordination
│       ├── frontend.md           # UI, Tailwind v4, Light/Dark mode & responsiveness
│       ├── backend.md            # Web3Forms, data schemas & future API routes
│       ├── map-3d.md             # Three.js 3D Sri Lanka map & atmosphere invariants
│       ├── qa.md                 # Build, regression, theme & accessibility checks
│       └── security.md           # Env/secrets hygiene, validation & dependency safety
├── next.config.mjs               # Next.js config (unoptimized images & legacy redirects)
├── postcss.config.mjs            # Tailwind CSS v4 PostCSS plugin
├── eslint.config.js              # ESLint flat config
├── package.json                  # Dependencies & Next.js scripts
├── .env.local.example            # Example environment variables for Web3Forms
├── public/
│   └── hero.jpg                  # Static public asset
└── src/
    ├── app/                      # Next.js App Router
    │   ├── globals.css           # Tailwind v4, @custom-variant dark, tokens, 3D & cursor styles
    │   ├── layout.jsx            # Root layout (Google Fonts, ThemeProvider, CustomCursor, ScrollToTop)
    │   ├── page.jsx              # Home page
    │   ├── destinations/page.jsx
    │   ├── experiences/page.jsx
    │   ├── tours/page.jsx
    │   ├── tourpackages/page.jsx
    │   ├── plantrip/page.jsx
    │   └── contact/page.jsx
    ├── components/               # Reusable UI, sections & client providers
    │   ├── Hero.jsx
    │   ├── SriLanka3DMap.jsx     # Interactive Three.js 3D Sri Lanka tourist map
    │   ├── CustomCursor.jsx      # Desktop-only luxury context-aware cursor
    │   ├── ThemeProvider.jsx     # Light/Dark mode context & localStorage persistence
    │   ├── ScrollToTop.jsx       # Route-change & refresh scroll reset
    │   ├── Reveal.jsx            # IntersectionObserver scroll fade-up animation
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── AboutUsSection.jsx
    │   ├── IntroSection.jsx      # Cyclic 3D "What's your journey?" carousel
    │   ├── ActivitiesSection.jsx
    │   ├── TourPackagesSection.jsx
    │   ├── TravelStoriesSection.jsx
    │   ├── OurIslandSection.jsx
    │   ├── HowItWorksSection.jsx
    │   ├── ThingsToDoSection.jsx
    │   ├── WhyTravelSection.jsx
    │   ├── DestinationsTop.jsx
    │   └── DestinationsGrid.jsx  # Filterable 45-destination grid + detail modal
    ├── data/
    │   ├── sriLankaPlaces.js     # 45 destinations, coastline geometry & time-of-day themes
    │   └── countries.js          # 195-country list for the Contact form
    └── assets/                   # Bundled images organized by section
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.18+ (20+ recommended)
- **npm** (included with Node.js)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/nimeshimantha/Travel-Website.git
   cd Travel-Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**

   Copy `.env.local.example` to `.env.local` and set your [Web3Forms](https://web3forms.com/) access key for the Contact Us form:
   ```bash
   cp .env.local.example .env.local
   ```
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server after `npm run build` |
| `npm run lint` | Runs Next.js ESLint checks |

---

## 👤 Author

**Nimesh Imantha**
- GitHub: [@nimeshimantha](https://github.com/nimeshimantha)
- Repository: [nimeshimantha/Travel-Website](https://github.com/nimeshimantha/Travel-Website)

---

## 📄 License

This project is open source and available for learning and personal portfolio use.
