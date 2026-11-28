import { eventService } from '../../services/eventService'
import type { Booking, Event } from '../../types/models'

export type SortOrder = 'date_asc' | 'price_asc' | 'price_desc'

export interface CatalogFilters {
  query: string
  city: string
  category: string
  sort: SortOrder
}

export function readFilters(params: URLSearchParams): CatalogFilters {
  const city = params.get('city') ?? ''
  const category = params.get('category') ?? ''
  const sort = params.get('sort')

  return {
    query: params.get('q') ?? '',
    city: eventService.getCity(city) ? city : '',
    category: eventService.getCategory(category) ? category : '',
    sort: sort === 'price_asc' || sort === 'price_desc' ? sort : 'date_asc',
  }
}

export function availableTickets(event: Event, bookings: Booking[]) {
  return eventService.listTicketTypes(event.id).map((ticket) => {
    const reserved = bookings
      .filter((booking) => booking.ticketTypeId === ticket.id && booking.eventSnapshot.startsAt === event.startsAt)
      .reduce((total, booking) => total + booking.quantity, 0)

    return { ...ticket, remaining: Math.max(0, ticket.remaining - reserved) }
  })
}

export function startingPrice(event: Event, bookings: Booking[]) {
  const prices = availableTickets(event, bookings)
    .filter((ticket) => ticket.remaining > 0)
    .map((ticket) => ticket.priceMinor)

  return prices.length ? Math.min(...prices) : null
}

export function bookingRestriction(event: Event, now = Date.now()) {
  if (event.status === 'cancelled') return 'ღონისძიება გაუქმებულია'
  if (Date.parse(event.startsAt) <= now) return 'ღონისძიება დასრულდა'
  return ''
}

export function filterEvents(events: Event[], filters: CatalogFilters, bookings: Booking[]) {
  const query = filters.query.trim().toLocaleLowerCase('ka-GE')

  return events
    .filter((event) => (
      event.title.toLocaleLowerCase('ka-GE').includes(query) &&
      (!filters.city || event.cityId === filters.city) &&
      (!filters.category || event.categoryId === filters.category)
    ))
    .map((event) => ({ event, price: startingPrice(event, bookings) }))
    .sort((a, b) => {
      const byId = a.event.id.localeCompare(b.event.id, 'en')
      if (filters.sort === 'date_asc') {
        return Date.parse(a.event.startsAt) - Date.parse(b.event.startsAt) || byId
      }

      if (a.price === null) return b.price === null ? byId : 1
      if (b.price === null) return -1
      const difference = filters.sort === 'price_asc' ? a.price - b.price : b.price - a.price
      return difference || byId
    })
}
