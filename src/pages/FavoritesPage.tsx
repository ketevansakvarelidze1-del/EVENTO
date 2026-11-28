import { EmptyState } from '../components/ui/EmptyState'
import { PageTitle } from '../components/ui/PageTitle'
import { useBookings } from '../features/bookings/BookingProvider'
import { startingPrice } from '../features/events/catalog'
import { EventCards } from '../features/events/EventCards'
import { useFavorites } from '../features/favorites/FavoritesProvider'
import { eventService } from '../services/eventService'

export function FavoritesPage() {
  const { favorites } = useFavorites()
  const { items } = useBookings()
  const results = favorites.flatMap((id) => {
    const event = eventService.getEvent(id)
    return event ? [{ event, price: startingPrice(event, items) }] : []
  })

  return (
    <div className="container page">
      <PageTitle text="რჩეულები"/>
      {results.length ? (
        <><h1 className="page-heading">რჩეულები</h1><h2 className="sr-only">შენახული ღონისძიებები</h2><EventCards results={results}/></>
      ) : (
        <EmptyState title="რჩეულების სია ცარიელია" detail="შეინახე საინტერესო ღონისძიებები გულის ღილაკით." icon="heart"/>
      )}
    </div>
  )
}
