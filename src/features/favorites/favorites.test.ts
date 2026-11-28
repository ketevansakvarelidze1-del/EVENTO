// @vitest-environment jsdom
import { beforeEach, expect, it } from 'vitest'
import { FAVORITES_KEY, favoritesReducer, readFavorites } from './favorites'

beforeEach(() => localStorage.clear())

it('does not add the same event ID more than once', () => {
  const items: string[] = []
  const action = { type: 'added', id: 'batumi-jazz' } as const
  expect(favoritesReducer(favoritesReducer(items, action), action)).toEqual(['batumi-jazz'])
})

it('deduplicates saved favorites and ignores deleted IDs and corrupt storage', () => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify({ schemaVersion: 1, items: ['batumi-jazz', 'batumi-jazz', 'unknown', 42] }))
  expect(readFavorites().items).toEqual(['batumi-jazz'])
  localStorage.setItem(FAVORITES_KEY, 'broken')
  expect(readFavorites().items).toEqual([])
})
