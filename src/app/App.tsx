import { Route, Routes } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { PageTitle } from '../components/ui/PageTitle'
import { BookingProvider } from '../features/bookings/BookingProvider'
import { FavoritesProvider } from '../features/favorites/FavoritesProvider'
import { ConfirmationPage, MyTicketsPage } from '../pages/BookingPages'
import { CheckoutPage } from '../pages/CheckoutPage'
import { EventPage } from '../pages/EventPage'
import { FavoritesPage } from '../pages/FavoritesPage'
import { HomePage } from '../pages/HomePage'
import { Layout } from './Layout'

function NotFound() {
  return (
    <div className="container page">
      <PageTitle text="გვერდი ვერ მოიძებნა"/>
      <EmptyState icon="search" title="გვერდი ვერ მოიძებნა"
        detail="მისამართი შეცვლილია ან გვერდი აღარ არსებობს." linkLabel="მთავარ გვერდზე დაბრუნება"/>
    </div>
  )
}

export function App() {
  return (
    <FavoritesProvider>
      <BookingProvider>
        <Routes>
          <Route element={<Layout/>}>
            <Route index element={<HomePage/>}/>
            <Route path="events/:eventId" element={<EventPage/>}/>
            <Route path="checkout/:eventId" element={<CheckoutPage/>}/>
            <Route path="bookings/:bookingId/confirmation" element={<ConfirmationPage/>}/>
            <Route path="my-tickets" element={<MyTicketsPage/>}/>
            <Route path="favorites" element={<FavoritesPage/>}/>
            <Route path="*" element={<NotFound/>}/>
          </Route>
        </Routes>
      </BookingProvider>
    </FavoritesProvider>
  )
}
