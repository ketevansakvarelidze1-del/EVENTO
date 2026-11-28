export type EventStatus = 'published' | 'cancelled'

export interface Event {
  id: string
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  categoryId: string
  cityId: string
  venue: string
  address: string
  startsAt: string
  timeZone: string
  status: EventStatus
  featured: boolean
}

export interface TicketType {
  id: string
  eventId: string
  name: string
  priceMinor: number
  currency: 'GEL'
  capacity: number
  remaining: number
}

export interface EventSnapshot {
  title: string
  startsAt: string
  timeZone: string
  venue: string
  ticketTypeName: string
}

export interface Booking {
  id: string
  eventId: string
  ticketTypeId: string
  quantity: number
  unitPriceMinor: number
  totalPriceMinor: number
  currency: 'GEL'
  customerName: string
  customerEmail: string
  status: 'demo_confirmed'
  createdAt: string
  eventSnapshot: EventSnapshot
}

export interface City {
  id: string
  name: string
}

export interface Category {
  id: string
  name: string
}
