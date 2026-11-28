import { createContext, useContext, useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { Booking } from '../../types/models'
import { BOOKINGS_KEY, createBooking, readBookings } from './booking'
import type { BookingInput, BookingResult } from './booking'

type BookingState = ReturnType<typeof readBookings>
type BookingAction = { type: 'saved'; items: Booking[] } | { type: 'reloaded'; state: BookingState }
type BookingContextValue = BookingState & { reserve: (input: BookingInput) => Promise<BookingResult> }

const BookingContext = createContext<BookingContextValue | null>(null)

function bookingsReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'saved': return { ...state, items: action.items, unavailable: false }
    case 'reloaded': return action.state
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingsReducer, undefined, readBookings)

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === BOOKINGS_KEY || event.key === null) {
        dispatch({ type: 'reloaded', state: readBookings() })
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  async function reserve(input: BookingInput) {
    const result = await createBooking(input)
    if ('booking' in result) dispatch({ type: 'saved', items: result.items })
    return result
  }

  return <BookingContext.Provider value={{ ...state, reserve }}>{children}</BookingContext.Provider>
}

export function useBookings() {
  const context = useContext(BookingContext)
  if (!context) throw new Error('BookingProvider is required.')
  return context
}
