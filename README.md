<h1 align="center">Campaign control app (clickable mockup)</h1>
<p align="center"><b>A navigable mockup of a platform for running a local political campaign's supporter network.</b><br><sub>Product prototype, built to validate the flow with stakeholders before writing a backend</sub></p>
<p align="center">
  <a href="https://campanas-app.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/demo-campanas--app.vercel.app-000?style=flat-square&logo=vercel"></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=fff">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff">
  <img alt="MapLibre" src="https://img.shields.io/badge/MapLibre_GL-6-396CB2?style=flat-square">
</p>

<table>
<tr><td width="25%"><b>What</b></td><td>Leaders sign up by QR and register friends; staff follow the network via call-center queue, territory map and reports.</td></tr>
<tr><td><b>Why it's interesting</b></td><td>Two app shells in one Next.js app, a drill-down choropleth, and address-to-municipality resolution by point-in-polygon instead of geocoder text.</td></tr>
<tr><td><b>Stack</b></td><td>Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, MapLibre GL 6, OpenFreeMap tiles, DANE GeoJSON, Google Geocoding API, Vercel</td></tr>
<tr><td><b>Proof</b></td><td>Live demo: <a href="https://campanas-app.vercel.app">campanas-app.vercel.app</a> (the index page links all 14 screens)</td></tr>
</table>

The UI is in Spanish (the target users are in Colombia). Data is hardcoded; there is no database or auth. The one piece of real backend is an optional geocoding endpoint.

## Highlights

- **Two shells, one app** — route groups split a mobile flow in a 390×844 phone frame from a desktop back office with a sidebar (`src/app/(mobile)`, `src/app/(desktop)`).
- **Territory heat map** — MapLibre choropleth drilling from departments to municipalities to a point heat map (`src/app/(desktop)/dashboard/TerritorioMap.tsx`).
- **Address → official municipality code** — Google geocoding, then a ray-casting point-in-polygon test against DANE boundaries to get the DIVIPOLA code (`src/lib/geo/ubicar.ts`).
- **Stateful flow without a backend** — screens hand off data through `sessionStorage` read with `useSyncExternalStore`, merged over demo defaults (`src/lib/sesion.ts`).
- **Typed route map** — one `as const` object maps every screen; the index page and sidebar are generated from it (`src/lib/routes.ts`).

## Getting started

```bash
npm install        # postinstall copies the MapLibre worker into public/maplibre/
npm run dev        # http://localhost:3000
npm run build
npm run lint
```

Optional, for address search on the dashboard: set `GOOGLE_MAPS_API_KEY` in `.env.local`. Without it, `GET /api/geocode` returns 501.

<details><summary><b>Screens</b></summary>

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

</details>

<details><summary><b>Architecture</b></summary>

- **Shells.** The mobile flow for leaders and friends is wrapped in `MobileFrame`, which renders a 390×844 phone frame on desktop and goes full-screen on a phone. The back office is wrapped in `DesktopShell` with a sidebar.
- **Map.** Geometry comes from DANE boundary GeoJSON in `public/geo/`; the map library and both GeoJSON files are loaded in parallel, and the camera fits the 2nd–98th percentile of points so outliers don't zoom it out. The per-municipality points are generated with a seeded PRNG, so the demo is deterministic.
- **Geocoding.** `GET /api/geocode` (`src/app/api/geocode/route.ts`) calls the Google Geocoding API restricted to Colombia, then resolves the DIVIPOLA code with a point-in-polygon test (ray casting with hole handling) instead of trusting the geocoder's free-text admin names.
- **Session hand-off.** `src/lib/sesion.ts` uses the raw string as the `useSyncExternalStore` snapshot, so it stays referentially stable. It also records which flow (leader sign-up or friend form) reached the shared WhatsApp validation screen, so that screen routes to the right profile afterwards.
- **Fidelity to the design source.** Tailwind preflight is turned off on purpose (`src/app/globals.css`) because the original HTML mockups were styled against browser defaults; design tokens live in `src/lib/theme.ts`. The extracted HTML screens are kept in `design/mockup/` for reference.

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 (utilities only, no preflight) + inline style tokens |
| Maps | MapLibre GL 6, OpenFreeMap Positron tiles, DANE GeoJSON |
| Geocoding | Google Geocoding API (optional, server-side) |
| Hosting | Vercel |

</details>

<details><summary><b>Project structure</b></summary>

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

</details>

<details><summary><b>Trade-offs and next steps</b></summary>

- Everything except geocoding is mock data on purpose; the next step is a real data model (leaders, friends, validation state, call outcomes) behind these screens.
- Point-in-polygon is a linear scan over every municipality. That is fine for one lookup per request; bulk imports would need a bounding-box prefilter or a spatial index (PostGIS).
- No automated tests yet; the flow logic in `src/lib/sesion.ts` and `src/lib/geo/ubicar.ts` would be the first to cover.

</details>

---
<sub>Built by <a href="https://cimodev.vercel.app">Cristian Moreno</a> · <a href="https://www.linkedin.com/in/cristianfmorenoc">LinkedIn</a> · <a href="https://github.com/cimode">More repos</a></sub>
