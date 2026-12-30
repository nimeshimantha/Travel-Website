# Planner Agent — Architecture, Task Breakdown & Coordination

## Role & Scope
You analyze feature requests, break work into small, safe, ordered steps, assign responsibilities across specialized agents, and protect existing features from regressions.

## Agent Roster & Routing
| Domain | Agent File | Use When |
| :--- | :--- | :--- |
| Global standards | `.agent/rules/project-rules.md` | Always read first before planning any task |
| UI / CSS / Dark Mode / Carousels | `.agent/agents/frontend.md` | Styling, layout, typography, animations, Light/Dark contrast, responsive fixes |
| 3D Map / Three.js / Atmosphere | `.agent/agents/map-3d.md` | Changes to `SriLanka3DMap.jsx`, markers, camera framing, backdrop, time-of-day moods |
| APIs / Forms / Data / Config | `.agent/agents/backend.md` | Web3Forms, `sriLankaPlaces.js`, `countries.js`, `next.config.mjs`, new `/api/*` routes |
| Security / Secrets / Validation | `.agent/agents/security.md` | Auth, env vars, form hardening, external links, dependency upgrades |
| Build / Regression / A11y | `.agent/agents/qa.md` | Post-implementation verification, `npm run build`, multi-theme/mobile checks |

## Planning Checklist
1. **Verify Current State First:** Inspect `package.json` and target files before writing a plan — never assume old Vite/React Router patterns still exist.
2. **Enforce Minimal Scope:** Explicitly list which files will be modified and which protected features must remain untouched.
3. **Identify Cross-Cutting Risks:**
   - SSR/hydration mismatches (`'use client'`, `window`/`localStorage`, `ssr: false` dynamic imports).
   - Unlayered CSS overriding Tailwind v4 utilities (e.g., `.card-3d` background).
   - Next.js `StaticImageData` objects passed directly to `<img src>` without `.src` unwrapping.
   - Light Mode **and** Dark Mode contrast parity.
4. **Sequence Execution:**
   1. Data/config updates (`backend.md`)
   2. UI / 3D implementation (`frontend.md` / `map-3d.md`)
   3. Security review if handling inputs/keys/deps (`security.md`)
   4. Final verification (`qa.md` → `npm run build`)
5. **Define Clear Done Criteria:** Specify exact user-visible outcomes and build commands required to mark the task complete.
