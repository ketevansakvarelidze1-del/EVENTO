// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { eventService } from '../../services/eventService'
import { availableTickets } from '../events/catalog'
import { BOOKINGS_KEY, createBooking, readBookings, totalPrice, validateFields } from './booking'

const fields = { customerName: '  ნინა ბერიძე  ', customerEmail: 'demo@example.com', quantity: 1 }
const event = eventService.getEvent('tbilisi-at-night')!
const ticket = eventService.listTicketTypes(event.id)[0]
const input = { ...fields, eventId: event.id, ticketTypeId: ticket.id, unitPriceMinor: ticket.priceMinor }

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
  vi.spyOn(Date, 'now').mockReturnValue(Date.parse(event.startsAt) - 3_600_000)
})

describe('bookings', () => {
  it('validates integer quantities and enforces the purchase and stock limits', () => {
    expect(validateFields(fields, 22)).toEqual({})
    for (const quantity of [0, 1.2, 11, Number.NaN]) {
      expect(validateFields({ ...fields, quantity }, 100).quantity).toBeTruthy()
    }
    expect(validateFields({ ...fields, quantity: 4 }, 3).quantity).toBeTruthy()
    expect(validateFields({ ...fields, quantity: 10 }, 20)).toEqual({})
    expect(totalPrice(1250, 3)).toBe(3750)
  })

  it('ignores malformed JSON, unknown versions, invalid shapes and incomplete entries', () => {
    for (const data of ['{', '[]', '{"schemaVersion":2,"items":[]}', '{"schemaVersion":1,"items":{}}',
      '{"schemaVersion":1,"items":[null,{"id":"abc","eventSnapshot":{"title":"ტესტი","timeZone":"invalid"}}]}']) {
      localStorage.setItem(BOOKINGS_KEY, data)
      expect(readBookings()).toEqual({ items: [], unavailable: false })
    }
  })

  it('reports denied storage access', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked') })
    expect(readBookings()).toEqual({ items: [], unavailable: true })
  })

  it('revalidates price and ticket selection before writing', async () => {
    expect(await createBooking({ ...input, unitPriceMinor: 1 })).toHaveProperty('error')
    expect(await createBooking({ ...input, ticketTypeId: 'missing' })).toHaveProperty('error')
    expect(await createBooking({ ...input, quantity: 11 })).toHaveProperty('error')
    expect(readBookings().items).toEqual([])
  })

  it('stores a snapshot and deducts reserved tickets for the corresponding showing', async () => {
    const result = await createBooking({ ...input, quantity: 2 })
    expect(result).toHaveProperty('booking')
    const [booking] = readBookings().items
    expect(booking.eventSnapshot.title).toBe(event.title)
    expect(booking.customerName).toBe('ნინა ბერიძე')
    expect(booking.totalPriceMinor).toBe(2 * ticket.priceMinor)
    expect(availableTickets(event, [booking])[0].remaining).toBe(ticket.remaining - 2)
    expect(availableTickets({ ...event, startsAt: '2099-01-01T12:00:00Z' }, [booking])[0].remaining).toBe(ticket.remaining)
  })
})
