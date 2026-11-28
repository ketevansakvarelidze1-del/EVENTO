import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  search: <><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/></>,
  heart: <path d="M20.4 5.1a4.9 4.9 0 0 0-6.9 0L12 6.6l-1.5-1.5a4.9 4.9 0 1 0-6.9 6.9L12 20.4l8.4-8.4a4.9 4.9 0 0 0 0-6.9Z"/>,
  ticket: <><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7Z"/><path d="M15 7v2m0 2v2m0 2v2"/></>,
  grid: <><rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/></>,
  music: <><path d="M8 17V6l12-3v11M8 10l12-3"/><ellipse cx="5" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="14.5" rx="3" ry="2.5"/></>,
  theater: <><path d="M13 6.5C16 7 19 6 21 5v7c0 3-2 6-5 7-1.6-.4-2.7-1.5-3.6-2.6M3 4c3 1.2 7 1.2 10 0v7c0 3.5-2.2 6.4-5 7.5C5.2 17.4 3 14.5 3 11V4Z"/><path d="M6 9h.2m3.6 0h.2M6 13c1.1 1.2 2.9 1.2 4 0m6-1h.2m2.6-1h.2"/></>,
  cinema: <><path d="M4 10h16v10H4zM4 10l-1-4 15-3 1 4zm3-5 3 3m3-4 3 3"/><path d="m10 13 4 2-4 2v-4Z"/></>,
  sport: <><circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12M6 18 18 6M12 3.5a9 9 0 0 0 8.5 8.5M3.5 12a9 9 0 0 1 8.5 8.5"/></>,
  festival: <><path d="m4 20 4-12 8 8-12 4Zm8-10c1-2 1-4 0-6m3 9c2-1 4-1 5 0m-4-6 3-3M8 4l.5 1M20 9h1m-2 9 1 1M7 14l3 3"/></>,
  technology: <><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M1.5 20h21M9 9l-2 2 2 2m6-4 2 2-2 2"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  calendar: <><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 11h16"/></>,
  sort: <><path d="M7 4v15m-3-3 3 3 3-3m7 4V5m-3 3 3-3 3 3"/></>,
  left: <path d="m14.5 6-6 6 6 6"/>,
  right: <path d="m9.5 6 6 6-6 6"/>,
  down: <path d="m6 9.5 6 6 6-6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m5 12 4.5 4.5L19 7"/>,
  alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5m0 3h.01"/></>,
}

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}
