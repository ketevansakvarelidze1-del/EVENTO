# EVENTO.GE student guide

## Components and routing

`src/app/App.tsx` sets up the providers and routes. The routes share a header, footer and main content area through `Layout`. Each page assembles pieces from a feature folder, such as the catalog cards or checkout form. The `Icon` and `EmptyState` components can be reused on any page.

React Router reads the current path and passes IDs to detail, checkout and confirmation pages. The catalog stores its search, city, category and sort order in the URL. Refreshing or sharing that URL restores the same filters. The wildcard route handles unknown paths, and a valid path with a missing ID has a record-specific error page.

## Service and TypeScript interfaces

The UI calls `eventService.listEvents()`, `getEvent(id)` and similar methods instead of reading the mock file directly. This keeps data access in one place. A future HTTP version would return promises and add loading and network error states to pages. The current synchronous calls return local data immediately.

The interfaces in `src/types/models.ts` describe events, ticket types and bookings. A booking stores a snapshot of the title, date, venue and ticket type. The confirmation can therefore show the original reservation if the catalog changes. Prices use integer tetri so multiplication stays exact.

## State and local storage

The search parameters hold filters. React `useState` holds temporary form values. Context lets routes and cards read common state, while `useReducer` applies typed actions for favorites and bookings. The list of filtered events and checkout totals are calculated from the current inputs.

`src/lib/storage.ts` reads and writes versioned browser data. Each feature validates stored items as they are loaded. The booking service checks availability again before saving and opens confirmation only after the write succeeds. Browsers with Web Locks serialize booking writes across tabs. The app uses a synchronous read and write on browsers without that API.

## Responsive CSS and accessibility

Global tokens set the colors, content width and spacing. CSS Modules give components their own class names. Grid changes the number of catalog columns as space changes, and Flexbox supports the header and scrollable category navigation. The carousel has keyboard controls and images reserve space before loading. Forms use visible labels and associate validation messages with the affected fields.

## Unit, component and browser testing

Vitest checks pure filtering, sorting and validation functions, plus storage behavior. React Testing Library submits the checkout form and checks visible errors, duplicate submission and failed persistence. Playwright drives Chromium through the entire booking flow, reloads the saved ticket, and checks direct URLs and six viewport widths. Browser tests set a fixed date so mock dates give repeatable results.

## Angular terms from the study checklist

Angular components and Angular Router fill similar roles to React components and React Router. Angular HttpClient would make HTTP calls, while this project's service reads local data. RxJS Observables can model asynchronous values and streams. Here synchronous data and React state meet the V1 needs. Angular Signals provide reactive state and derived values. EVENTO.GE uses React state, Context, reducers and calculations during rendering for those jobs. TypeScript interfaces, LocalStorage, responsive CSS and the testing principles apply in either framework.
