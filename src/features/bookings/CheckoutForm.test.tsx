// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { eventService } from '../../services/eventService'
import { BOOKINGS_KEY, readBookings } from './booking'
import { BookingProvider } from './BookingProvider'
import { CheckoutForm } from './CheckoutForm'

const event = eventService.getEvent('tbilisi-at-night')!

beforeEach(() => {
  localStorage.clear()
  vi.spyOn(Date, 'now').mockReturnValue(Date.parse(event.startsAt) - 3_600_000)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  render(
    <MemoryRouter initialEntries={['/checkout']}>
      <BookingProvider>
        <Routes>
          <Route path="/checkout" element={<CheckoutForm event={event} tickets={eventService.listTicketTypes(event.id)}/>}/>
          <Route path="/bookings/:bookingId/confirmation" element={<h1>დემო ჯავშანი დადასტურდა</h1>}/>
        </Routes>
      </BookingProvider>
    </MemoryRouter>,
  )

  return {
    user: userEvent.setup(),
    name: screen.getByLabelText('სახელი და გვარი'),
    email: screen.getByLabelText('ელფოსტა'),
    quantity: screen.getByLabelText('რაოდენობა'),
    submit: screen.getByRole('button', { name: 'დემო ჯავშნის დადასტურება' }),
  }
}

describe('checkout form', () => {
  it('shows errors beside invalid name, email and quantity and keeps storage empty', async () => {
    const form = setup()
    await form.user.type(form.name, 'ა')
    await form.user.type(form.email, 'incorrect-email')
    await form.user.clear(form.quantity)
    await form.user.type(form.quantity, '11')
    await form.user.click(form.submit)

    expect(form.name).toHaveAccessibleDescription('სახელი და გვარი უნდა შეიცავდეს 2-დან 100-მდე სიმბოლოს.')
    expect(form.email).toHaveAccessibleDescription('მიუთითე ელფოსტის სწორი მისამართი.')
    expect(form.quantity).toHaveAccessibleDescription('მიუთითე მთელი რიცხვი 1-დან 10-მდე.')
    expect(form.quantity).toHaveFocus()
    expect(readBookings().items).toHaveLength(0)
  })

  it('submits only once even when two submit events arrive before navigation', async () => {
    const form = setup()
    await form.user.type(form.name, 'ნინა ბერიძე')
    await form.user.type(form.email, 'demo@example.com')

    await act(async () => {
      const element = form.submit.closest('form')!
      fireEvent.submit(element)
      fireEvent.submit(element)
    })

    expect(await screen.findByRole('heading', { name: 'დემო ჯავშანი დადასტურდა' })).toBeInTheDocument()
    expect(readBookings().items).toHaveLength(1)
  })

  it('stays on checkout with a visible error when a booking cannot be saved', async () => {
    const original = Storage.prototype.setItem
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, key, value) {
      if (key === BOOKINGS_KEY) throw new Error('Storage is full')
      original.call(this, key, value)
    })
    const form = setup()
    await form.user.type(form.name, 'ნინა ბერიძე')
    await form.user.type(form.email, 'demo@example.com')
    await form.user.click(form.submit)

    expect(await screen.findByRole('alert')).toHaveTextContent('ჯავშანი ვერ შეინახა')
    expect(form.submit).toBeEnabled()
    expect(readBookings().items).toHaveLength(0)
  })
})
