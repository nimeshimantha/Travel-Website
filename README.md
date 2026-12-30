<div align="center">

# 🌴 Sri Lanka Travels

**Where Dreams Take Flight** — A modern, interactive travel and tourism web application built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, and **Three.js**.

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

- **Interactive 3D Sri Lanka Map (Hero Section)**
  - Clean, upright extruded 3D Sri Lanka map rendered with **Three.js** inside a client-only dynamically loaded component (`ssr: false`).
  - Subtle **regional South Asia / Indian Ocean backdrop** featuring Southern India, Maldives, Bay of Bengal, Arabian Sea, Andaman Islands, and latitude/longitude graticule lines.
  - **Circular photo-thumbnail destination markers** projected directly onto the island surface using bundled local assets (`15 Highlights` view by default with a one-click toggle to show **all 45 destinations**).
  - Full **360° drag-to-rotate & scroll zoom** (`OrbitControls` with damping), drag-safe marker clicks, and **gentle ambient idle float + slow auto-orbit** that pauses smoothly during interaction and respects `prefers-reduced-motion`.
  - Anchored right-side glassmorphic **Destination Preview Card** with photo banner, category & province badges, best time to visit, coordinates, and an **`Explore →`** button opening a detailed destination drawer.

- **Automatic Local Time-of-Day Atmosphere**
  - Detects the user's local system hour (`Morning`, `Afternoon`, `Evening`, `Night`) and re-checks every 60 seconds.
  - Smoothly transitions sky shader gradients, directional sunlight/moonlight, fog, ocean colors, regional map tinting, stars, and marker glow.
  - Includes a subtle bottom-right **`Live`** badge with an interactive preview switcher to test all four lighting moods.

- **“What’s Your Journey?” Cyclic 3D Carousel**
  - True infinite/cyclic 5-card 3D fan carousel that rotates smoothly on both desktop and mobile.
  - Features perfectly centered circular unclipped imagery, balanced vertical spacing, crisp `<` / `>` glassmorphic arrow buttons, pagination dots, click-to-center cards, and **keyboard Left/Right arrow navigation**.

- **Comprehensive Sri Lanka Destinations Dataset**
  - **45 real travel destinations** spanning **all 9 provinces** of Sri Lanka (`src/data/sriLankaPlaces.js`) with WGS84 coordinates, categories, regions, descriptions, best times to visit, top highlights, and ES-imported photos.
  - Interactive province filter pills and rich detail modal on the `/destinations` page.

- **Site-Wide Light / Dark Mode**
  - Powered by **Tailwind CSS v4** class-based dark mode (`@custom-variant dark (&:where(.dark, .dark *));`) with smooth color transitions.
  - Accessible Sun/Moon toggle placed immediately next to **`CONTACT US`** in the navbar (and accessible on mobile), persisted via `localStorage`.

- **Cohesive 3D UI Polish & Smooth Navigation**
  - Consistent 3D elevation, subtle hover tilt/lift (`.card-3d`, `.image-3d-frame`, `.glass-3d`, `.arrow-btn-3d`), and press-feedback buttons across all sections and pages.
  - **Automatic Scroll-to-Top** on every route navigation and browser refresh (`window.history.scrollRestoration = 'manual'`).

- **Working Contact Inquiry Form**
  - Integrated with **Web3Forms API** (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) and a searchable **195-country** dropdown (`src/data/countries.js`).

---

## 🧭 Pages & Routes

| Route | Purpose | Key Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | 3D Sri Lanka Map Hero, Wanderlust Awards highlight, cyclic 3D journey carousel, activities, 14-day packages, travel stories, Our Island map, planning steps, Things To Do map, and Why Travel section |
| `/destinations` | **Destinations** | Interactive filterable grid of **45 destinations across all 9 provinces** with detail modal |
| `/experiences` | **Experiences** | Curated destination & experience cards with pagination controls and package link |
| `/tours` | **Tours** | Bespoke tour overview, Sigiriya split showcase, CTA to Plan Trip, and island stats |
| `/tourpackages` | **Tour Packages** | Featured tour package cards (*Classic Mini Tour*, *Best of Sri Lanka*, *Scenic Sri Lanka*, *Ultimate Sri Lanka*) — legacy `/tuorpackages` & `/tuorpackage` paths redirect here automatically |
| `/plantrip` | **Plan Your Trip** | Personalized travel planner landing page |
| `/contact` | **Contact Us** | Web3Forms-powered inquiry form with name, email, 195-country select, and message |

---

## 📁 Project Structure

```text
Travel-Website/
├── next.config.mjs               # Next.js config (unoptimized images & legacy route redirects)
├── postcss.config.mjs            # Tailwind CSS v4 PostCSS plugin configuration
├── eslint.config.js              # ESLint flat config
├── package.json                  # Dependencies & Next.js scripts
├── .env.local.example            # Example environment variables for Web3Forms
├── public/
│   └── hero.jpg                  # Static public asset
└── src/
    ├── app/                      # Next.js App Router
    │   ├── globals.css           # Tailwind v4 import, @custom-variant dark, & 3D utilities
    │   ├── layout.jsx            # Root layout (metadata, ThemeProvider, ScrollToTop, Navbar, Footer)
    │   ├── page.jsx              # Home page
    │   ├── destinations/page.jsx
    │   ├── experiences/page.jsx
    │   ├── tours/page.jsx
    │   ├── tourpackages/page.jsx
    │   ├── plantrip/page.jsx
    │   └── contact/page.jsx
    ├── components/               # Reusable UI & section components
    │   ├── Hero.jsx
    │   ├── SriLanka3DMap.jsx     # Interactive Three.js 3D Sri Lanka tourist map
    │   ├── ThemeProvider.jsx     # Light/Dark mode context & localStorage persistence
    │   ├── ScrollToTop.jsx       # Route-change & refresh scroll reset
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

   Copy `.env.local.example` to `.env.local` and add your [Web3Forms](https://web3forms.com/) access key for the Contact Us form:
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
