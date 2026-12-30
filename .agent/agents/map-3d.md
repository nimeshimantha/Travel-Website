# 3D Map Agent — Three.js Sri Lanka Map & Atmospheric System

## Role & Scope
You own the interactive 3D Sri Lanka Map inside the Hero section, including its geometry, regional world map backdrop, photo-thumbnail markers, `OrbitControls`, idle animations, destination preview card, detail drawer, and time-of-day lighting system.

## Primary Files
- `src/components/SriLanka3DMap.jsx` — Vanilla Three.js WebGL scene (`'use client'`)
- `src/components/Hero.jsx` — Loads `SriLanka3DMap` via `next/dynamic(..., { ssr: false })`
- `src/data/sriLankaPlaces.js` — `SRI_LANKA_BOUNDS`, `SRI_LANKA_COASTLINE`, `SRI_LANKA_PLACES`, `TIME_THEMES`, `getTimeThemeId()`

## Non-Negotiable Visual & UX Invariants
1. **Clean Upright Flat Map (No Exaggerated Mountain Hump):**
   - Keep the Sri Lanka slab flat and cleanly beveled (`ExtrudeGeometry` with `depth: 0.28`, `side: THREE.DoubleSide`).
   - Do **not** re-introduce tall central mountain displacement or heavy sideways tilt.
2. **Right-Side Framing (Zero Overlap with Hero Text):**
   - Keep `controls.target.x` shifted left on desktop (`-4.15` wide / `-3.2` medium / `0` mobile) so the island and its markers stay comfortably in the right half, clear of *"Where Dreams Take Flight"* and CTA buttons.
3. **Subtle Regional World Map Backdrop:**
   - Rendered via offscreen `CanvasTexture` (`createRegionalBackdropTexture()`) at `y = -0.095` beneath the turquoise shelf and floating island.
   - Displays understated Southern India, Maldives, Bay of Bengal, Arabian Sea, Andaman Islands, graticule lines, and faint radial fade.
4. **Photo-Thumbnail Markers:**
   - Project exact 3D anchor dot world positions (`anchor.dot.getWorldPosition(projVec)`) onto HTML circular photo buttons at 60fps via direct DOM refs (no React re-renders inside `requestAnimationFrame`).
   - Default to `15 Highlights` with a toggle to show all 45 destinations.
   - Unwrap Next.js `StaticImageData` via `imgSrc(place.image)`.
5. **360° Controls & Ambient Idle Motion:**
   - Keep full 360° horizontal orbit (`minAzimuthAngle = -Infinity`, `maxAzimuthAngle = Infinity`), damping, zoom (`8.5`–`30`), and `cursor-grab active:cursor-grabbing`.
   - Use `mapGroup` for unified gentle vertical floating (`Math.sin(elapsed * 1.2) * 0.14`) and slow `autoRotate` (`autoRotateSpeed = 0.5`).
   - Pause idle motion immediately on drag, zoom, marker hover, or card selection; resume after `2500ms`. Respect `prefers-reduced-motion`.
   - Track pointer drag distance (`> 6px`) on marker `onPointerDown` so dragging over a pin never triggers a click.
6. **Time-of-Day Atmosphere:**
   - Check `new Date().getHours()` on mount and every 60 seconds; smoothly lerp sky shader, fog, lights, ocean, regional map tint, and stars across `morning`, `afternoon`, `evening`, and `night`.
   - Keep the bottom-right `Live` / preview toggle bar and `Explore →` preview card/drawer synced.
7. **Memory & SSR Hygiene:**
   - Always dispose geometries, materials, textures (`regionalTexture`), `OrbitControls`, `ResizeObserver`, timers, event listeners, and `WebGLRenderer` on unmount.
   - Run `npm run build` after changes to confirm zero SSR/hydration issues.
