# EVENTO.GE

EVENTO.GE is a Georgian event catalog with a demo ticket reservation flow. It uses React, TypeScript, Vite, React Router, CSS Modules and browser storage.

## Run locally

Use Node.js 24 and npm. Node.js 22.13 or newer in the 22.x line also works.

```sh
npm ci
npm run dev
```

Search the catalog, combine city and category filters, sort by date or price, and save favorites. Event pages show ticket availability. Completed demo bookings appear under **ჩემი ბილეთები**.

## Data and API

The catalog contains twelve fictional events in three Georgian cities. The local `eventService` exposes events, ticket types and reference lists. Prices are in tetri and dates display in the event’s timezone. The schedule shifts every three weeks to keep upcoming examples available.

V1 has no HTTP API or payment processing. Use fictional contact details for reservations. Bookings and favorites are stored in the current browser. Clearing site data removes them. Ticket counts reflect the mock inventory and this browser’s bookings.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
```

Vitest covers catalog, validation, storage and checkout components. Playwright builds the app and checks the booking flow, direct links, refresh, and responsive layouts in Chromium.

## Deployment

Run `npm run build` to create `dist/`. On Netlify, use `npm run build` as the build command and `dist` as the publish directory. The included `public/_redirects` rule serves the app for direct route visits. Review the [Netlify SPA rewrite documentation](https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps).

See the [student guide](docs/student-guide.md) and [photo credits](docs/photos.md). Noto Sans Georgian is distributed under the SIL Open Font License.
