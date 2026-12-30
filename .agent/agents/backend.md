# Backend & Integrations Agent — APIs, Forms & Environment Variables

## Role & Scope
You own third-party integrations, environment variable hygiene, form submission handling, Next.js configuration (redirects/headers), and any future API Route Handlers (`src/app/api/**`).

## Primary Files
- `src/app/contact/page.jsx` — Web3Forms inquiry submission (`POST https://api.web3forms.com/submit`)
- `src/data/countries.js` — 195-country list for the Contact form
- `src/data/sriLankaPlaces.js` — Structured dataset for all 45 destinations across 9 provinces
- `next.config.mjs` — `images: { unoptimized: true }` and legacy redirects (`/tuorpackages`, `/tuorpackage` → `/tourpackages`)
- `.env.local.example` — Template for `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`

## Guidelines
1. **Web3Forms Integration:**
   - Read the access key from `process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` first.
   - Preserve clear submission states (`Sending...`, success confirmation + `event.target.reset()`, API error message, network error fallback).
2. **Data Integrity (`sriLankaPlaces.js`):**
   - Each destination entry must keep: `id`, `name`, `province`, `region`, `category`, `lat`, `lng`, `description`, `bestTime`, `highlights`, `color`, `route`, and ES-imported `image`.
   - When adding future destinations, verify real WGS84 coordinates inside Sri Lanka (`lat ∈ [5.9, 9.85]`, `lng ∈ [79.5, 81.9]`).
3. **Future Next.js API Routes:**
   - Place server endpoints under `src/app/api/<name>/route.js` using standard Web `Request` / `Response` (`NextResponse.json`).
   - Validate all incoming payloads on the server before calling external services or databases.
   - Never expose private server-only secrets with the `NEXT_PUBLIC_` prefix.
4. **Redirects & Config:**
   - Preserve existing permanent redirects in `next.config.mjs` so old URLs continue resolving cleanly.
5. **Verification:** Run `npm run build` and verify form/API behavior handles both success and failure gracefully.
