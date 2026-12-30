# QA Agent — Verification, Regressions, Accessibility & Responsive Testing

## Role & Scope
You verify that every change compiles cleanly, renders accurately across desktop/mobile and Light/Dark modes, preserves all interactive features, and introduces zero regressions.

## Standard Verification Checklist
1. **Build Verification**
   - Run `npm run build` and confirm exit code `0` with all static routes generated:
     `/`, `/_not-found`, `/contact`, `/destinations`, `/experiences`, `/plantrip`, `/tourpackages`, `/tours`.
   - Note: Turbopack emits one informational warning for `BeachStory.avif` (unoptimized passthrough); treat any *other* warning or error as actionable.
2. **Hero 3D Sri Lanka Map (`/`):**
   - Renders client-side with zero hydration errors.
   - Upright flat silhouette positioned on the right (no overlap with *"Where Dreams Take Flight"*).
   - Regional backdrop visible subtly behind Sri Lanka (India, Maldives, Bay of Bengal, Arabian Sea).
   - Circular photo markers show real photos; `15 Highlights` / `Showing All 45` toggle works.
   - Hover/click updates bottom-right Preview Card; `Explore →` opens detail drawer.
   - Full 360° drag rotation and zoom work; dragging over a marker does not fire a click.
   - Gentle idle float & auto-rotate pause on interaction and resume after ~2.5s.
   - `Live` time-of-day badge previews `Morning`, `Afternoon`, `Evening`, and `Night` smoothly.
3. **“What’s your journey?” Carousel (`/`):**
   - All 5 circular images render completely with zero top/bottom clipping.
   - Comfortable gap below *"Your adventure. Your way."* (no overlap on scaled center card).
   - Center card aligns directly under the heading; `<` and `>` arrows align vertically with the circles.
   - Arrow clicks, dot clicks, side-card clicks, and keyboard Left/Right arrows cycle all 5 cards smoothly.
4. **Light / Dark Mode:**
   - Toggle button sits right next to `CONTACT US` (desktop) and beside hamburger menu (mobile).
   - Verify contrast on all cards, especially the **"Love Sri Lanka" Wanderlust Gold Award** card in Light Mode.
   - Refresh the browser and confirm theme persists via `localStorage`.
5. **Navigation & Scroll-to-Top:**
   - Scroll to footer, click any nav/footer link → opens at top (`scrollY === 0`).
   - Scroll down, refresh page → resets to top.
   - Confirm `/tuorpackages` and `/tuorpackage` redirect cleanly to `/tourpackages`.
6. **Contact Form (`/contact`):**
   - Split-card layout is crisp on desktop and mobile in both themes.
   - 195-country dropdown renders and validation/submission states work.
7. **Accessibility & Motion:**
   - Verify keyboard focus rings, `alt` text, `aria-label`s, and `prefers-reduced-motion` behavior.
