import { readItems } from '../../lib/storage'
import { eventService } from '../../services/eventService'

export const FAVORITES_KEY = 'events-demo:favorites:v1'
export type FavoritesAction = { type: 'added' | 'removed'; id: string } | { type: 'reloaded'; items: string[] }

export function favoritesReducer(items: string[], action: FavoritesAction): string[] {
  switch (action.type) {
    case 'added': return items.includes(action.id) ? items : [...items, action.id]
    case 'removed': return items.filter((id) => id !== action.id)
    case 'reloaded': return action.items
  }
}

export function readFavorites() {
  const stored = readItems(FAVORITES_KEY, (value): value is string => (
    typeof value === 'string' && Boolean(eventService.getEvent(value))
  ))
  return { ...stored, items: [...new Set(stored.items)] }
}
