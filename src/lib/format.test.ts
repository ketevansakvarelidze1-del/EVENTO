import { expect, it } from 'vitest'
import { formatDate, formatEventTime } from './format'

it('uses Georgian month names and formats dates in the event timezone', () => {
  const date = '2026-12-31T22:15:00Z'
  expect(formatDate(date, 'Asia/Tbilisi')).toBe('1 იანვარი')
  expect(formatEventTime(date, 'Asia/Tbilisi', true)).toBe('1 იანვარი, 2027 · 02:15')
})
