import { isRecord, readItems, writeItems } from '../../lib/storage'
import { eventService } from '../../services/eventService'
import type { Booking } from '../../types/models'
import { availableTickets, bookingRestriction } from '../events/catalog'

export const BOOKINGS_KEY = 'events-demo:bookings:v1'
export const MAX_TICKETS = 10
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const datePattern = /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/

export interface BookingInput {
  eventId: string
  ticketTypeId: string
  quantity: number
  customerName: string
  customerEmail: string
  unitPriceMinor: number
}

export function validateFields(input: Pick<BookingInput, 'customerName' | 'customerEmail' | 'quantity'>, remaining: number) {
  const errors: Partial<Record<'customerName' | 'customerEmail' | 'quantity', string>> = {}
  const name = input.customerName.trim()
  const limit = Math.min(remaining, MAX_TICKETS)

  if (name.length < 2 || name.length > 100) errors.customerName = 'სახელი და გვარი უნდა შეიცავდეს 2-დან 100-მდე სიმბოლოს.'
  if (!emailPattern.test(input.customerEmail.trim())) errors.customerEmail = 'მიუთითე ელფოსტის სწორი მისამართი.'
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > limit) {
    errors.quantity = limit > 0 ? `მიუთითე მთელი რიცხვი 1-დან ${limit}-მდე.` : 'ამ ტიპის ბილეთები აღარ არის.'
  }

  return errors
}

export function totalPrice(unitPriceMinor: number, quantity: number) {
  return unitPriceMinor * quantity
}

function isDate(value: unknown): value is string {
  return typeof value === 'string' && datePattern.test(value) && Number.isFinite(Date.parse(value))
}

function isTimeZone(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try {
    new Intl.DateTimeFormat('ka-GE', { timeZone: value })
    return true
  } catch {
    return false
  }
}

function isBooking(value: unknown): value is Booking {
  if (!isRecord(value) || !isRecord(value.eventSnapshot)) return false
  const snapshot = value.eventSnapshot
  const quantity = value.quantity
  const price = value.unitPriceMinor

  return (
    [value.id, value.eventId, value.ticketTypeId, snapshot.title, snapshot.venue, snapshot.ticketTypeName]
      .every((field) => typeof field === 'string' && field.trim().length > 0) &&
    typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_TICKETS &&
    typeof price === 'number' && Number.isSafeInteger(price) && price >= 0 &&
    Number.isSafeInteger(value.totalPriceMinor) && value.totalPriceMinor === price * quantity &&
    typeof value.customerName === 'string' && value.customerName.trim().length >= 2 &&
    value.customerName.trim().length <= 100 &&
    typeof value.customerEmail === 'string' && emailPattern.test(value.customerEmail) &&
    value.currency === 'GEL' && value.status === 'demo_confirmed' &&
    isDate(value.createdAt) && isDate(snapshot.startsAt) && isTimeZone(snapshot.timeZone)
  )
}

export function readBookings() {
  const stored = readItems(BOOKINGS_KEY, isBooking)
  return { ...stored, items: [...new Map(stored.items.map((booking) => [booking.id, booking])).values()] }
}

export type BookingResult = { booking: Booking; items: Booking[] } | { error: string }

function saveBooking(input: BookingInput): BookingResult {
  const stored = readBookings()
  if (stored.unavailable) return { error: 'ჯავშნები ვერ ჩაიტვირთა. შეამოწმე ბრაუზერის საცავის პარამეტრები.' }

  const event = eventService.getEvent(input.eventId)
  if (!event) return { error: 'ღონისძიება ვერ მოიძებნა.' }

  const restriction = bookingRestriction(event)
  if (restriction) return { error: restriction }

  const ticket = availableTickets(event, stored.items).find((type) => type.id === input.ticketTypeId)
  if (!ticket || ticket.remaining === 0) return { error: 'არჩეული ტიპის ბილეთები აღარ არის.' }
  if (ticket.priceMinor !== input.unitPriceMinor) return { error: 'ბილეთის ფასი შეიცვალა. გადაამოწმე შეკვეთა.' }

  const errors = validateFields(input, ticket.remaining)
  const error = Object.values(errors)[0]
  if (error) return { error }

  const booking: Booking = {
    id: crypto.randomUUID(),
    eventId: event.id,
    ticketTypeId: ticket.id,
    quantity: input.quantity,
    unitPriceMinor: ticket.priceMinor,
    totalPriceMinor: totalPrice(ticket.priceMinor, input.quantity),
    currency: 'GEL',
    customerName: input.customerName.trim(),
    customerEmail: input.customerEmail.trim(),
    status: 'demo_confirmed',
    createdAt: new Date().toISOString(),
    eventSnapshot: {
      title: event.title,
      startsAt: event.startsAt,
      timeZone: event.timeZone,
      venue: event.venue,
      ticketTypeName: ticket.name,
    },
  }
  const items = [booking, ...stored.items]

  if (!writeItems(BOOKINGS_KEY, items)) return { error: 'ჯავშანი ვერ შეინახა. სცადე ხელახლა.' }
  return { booking, items }
}

export async function createBooking(input: BookingInput): Promise<BookingResult> {
  try {
    if (navigator.locks) return await navigator.locks.request(BOOKINGS_KEY, () => saveBooking(input))
    return saveBooking(input)
  } catch {
    return { error: 'ჯავშანი ვერ შეინახა. სცადე ხელახლა.' }
  }
}
