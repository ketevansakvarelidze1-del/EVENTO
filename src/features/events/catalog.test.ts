import { describe, expect, it } from 'vitest'
import { eventService } from '../../services/eventService'
import { filterEvents, readFilters } from './catalog'

const events = eventService.listEvents()
const defaults = readFilters(new URLSearchParams())

describe('catalog filters', () => {
  it('combines a case-insensitive, trimmed search with city and category', () => {
    const filters = { ...defaults, query: '  reACT  ', city: 'tbilisi', category: 'technology' }
    expect(filterEvents(events, filters, []).map(({ event }) => event.id)).toEqual(['react-workshop'])
    expect(filterEvents(events, { ...filters, city: 'batumi' }, [])).toEqual([])
    expect(filterEvents(events, { ...filters, category: 'music' }, [])).toEqual([])
  })

  it('ignores unknown city, category and sorting values', () => {
    const params = new URLSearchParams('city=missing&category=unknown&sort=invalid')
    expect(readFilters(params)).toEqual(defaults)
  })

  it('orders numeric prices in either direction and keeps sold-out events last', () => {
    for (const sort of ['price_asc', 'price_desc'] as const) {
      const result = filterEvents(events, { ...defaults, sort }, [])
      const prices = result.slice(0, -1).map(({ price }) => price!)
      const expected = [...prices].sort((a, b) => sort === 'price_asc' ? a - b : b - a)

      expect(prices).toEqual(expected)
      expect(prices).toContain(0)
      expect(result.at(-1)?.event.id).toBe('winter-court')
    }
  })

  it('breaks price and date ties by event ID', () => {
    const tied = [
      { ...events[0], id: 'z-event' },
      { ...events[0], id: 'a-event' },
    ]

    for (const sort of ['date_asc', 'price_asc', 'price_desc'] as const) {
      expect(filterEvents(tied, { ...defaults, sort }, []).map(({ event }) => event.id))
        .toEqual(['a-event', 'z-event'])
    }
  })
})
