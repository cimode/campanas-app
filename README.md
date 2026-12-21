# Campaign control app — clickable mockup

A navigable Next.js mockup of a platform for running a local political campaign's supporter network: leaders sign up from a QR code, register friends, validate them over WhatsApp, and campaign staff follow the network from a call-center queue, a territory dashboard and reports. It was built to validate the product flow with stakeholders before writing a backend.

[![Live demo](https://img.shields.io/badge/demo-campanas--app.vercel.app-000?style=flat-square&logo=vercel)](https://campanas-app.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)
![MapLibre](https://img.shields.io/badge/MapLibre_GL-6-396CB2?style=flat-square)

**Live demo:** https://campanas-app.vercel.app — the index page links every screen.

The UI is in Spanish (the target users are in Colombia). Data is hardcoded; there is no database or auth. The one piece of real backend is an optional geocoding endpoint.

## Highlights

- **Two shells, one app.** Route groups split the product into a mobile flow for leaders and friends (`src/app/(mobile)`, wrapped in `MobileFrame`, which renders a 390×844 phone frame on desktop and goes full-screen on a phone) and a desktop back office (`src/app/(desktop)`, wrapped in `DesktopShell` with a sidebar).
- **Territory heat map** (`src/app/(desktop)/dashboard/TerritorioMap.tsx`): a MapLibre choropleth that drills down from departments to municipalities to a point heat map inside a municipality. Geometry comes from DANE boundary GeoJSON in `public/geo/`; the map library and both GeoJSON files are loaded in parallel, and the camera fits the 2nd–98th percentile of points so outliers don't zoom it out. The per-municipality points are generated with a seeded PRNG, so the demo is deterministic.
- **Address → official municipality code.** `GET /api/geocode` (`src/app/api/geocode/route.ts`) calls the Google Geocoding API restricted to Colombia, then resolves the DIVIPOLA code with a point-in-polygon test against the DANE municipal boundaries (`src/lib/geo/ubicar.ts`, ray casting with hole handling) instead of trusting the geocoder's free-text admin names. It returns 501 when `GOOGLE_MAPS_API_KEY` is not set.
- **Stateful flow without a backend.** `src/lib/sesion.ts` hands data between mobile screens through `sessionStorage`, read with `useSyncExternalStore` (raw string as the snapshot, so it stays referentially stable) and merged over demo defaults. It also records which flow (leader sign-up or friend form) reached the shared WhatsApp validation screen, so that screen routes to the right profile afterwards.
- **Typed route map** (`src/lib/routes.ts`): one `as const` object maps every screen, and the index page and sidebar are generated from it.
- **Fidelity to the design source.** Tailwind preflight is turned off on purpose (`src/app/globals.css`) because the original HTML mockups were styled against browser defaults; design tokens live in `src/lib/theme.ts`. The extracted HTML screens are kept in `design/mockup/` for reference.

## Screens

| # | Screen | Route |
|---|---|---|
| 01 | Scan QR + legal terms | `/qr` |
| 02 | Leader sign-up | `/registro` |
| 03 | Friend form | `/amigo` |
| 04 | WhatsApp validation | `/validacion` |
| 4B | Friend profile | `/amigo/perfil` |
| 4C | Friend → leader upgrade (asks only for missing fields) | `/amigo/lider` |
| 05 | Leader profile + share link | `/lider` |
| 06 | Wallet card | `/lider/wallet` |
| 07 | Add friends | `/lider/agregar` |
| 08 | Admin settings | `/configuracion` |
| 09 | Call-center queue | `/call-center` |
| 10 | Candidate dashboard with territory map | `/dashboard` |
| 11 | Network report | `/informes` |
| 12 | Contacts list + detail drawer | `/contactos` |

`/scrapping-candidatos` (linked from the index only) shows a recorded demo of a separate scraping automation; that automation's code is not in this repo.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 (utilities only, no preflight) + inline style tokens |
| Maps | MapLibre GL 6, OpenFreeMap Positron tiles, DANE GeoJSON |
| Geocoding | Google Geocoding API (optional, server-side) |
| Hosting | Vercel |

## Getting started

```bash
npm install        # postinstall copies the MapLibre worker into public/maplibre/
npm run dev        # http://localhost:3000
npm run build
npm run lint
```

Optional, for address search on the dashboard:

```bash
# .env.local
GOOGLE_MAPS_API_KEY=your-key
```

## Project structure

```
src/
├── app/
│   ├── (mobile)/        # leader and friend flow (qr, registro, amigo, validacion, lider/…)
│   ├── (desktop)/       # back office (dashboard, call-center, contactos, informes, configuracion)
│   ├── api/geocode/     # Google geocoding + DANE point-in-polygon
│   └── page.tsx         # index of all screens
├── components/          # MobileFrame, DesktopShell, Toast
└── lib/
    ├── geo/             # DIVIPOLA catalog and point-in-polygon lookup
    ├── routes.ts        # typed route map
    ├── sesion.ts        # sessionStorage hand-off between screens
    └── theme.ts         # design tokens
design/mockup/           # original HTML screens, for reference
public/geo/              # department and municipality boundaries (GeoJSON)
```

## Trade-offs and next steps

- Everything except geocoding is mock data on purpose; the next step is a real data model (leaders, friends, validation state, call outcomes) behind these screens.
- Point-in-polygon is a linear scan over every municipality. That is fine for one lookup per request; bulk imports would need a bounding-box prefilter or a spatial index (PostGIS).
- No automated tests yet; the flow logic in `src/lib/sesion.ts` and `src/lib/geo/ubicar.ts` would be the first to cover.

---

Built by [Cristian Moreno](https://cimodev.vercel.app) · [LinkedIn](https://www.linkedin.com/in/cristianfmorenoc)
