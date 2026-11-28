import { Link, useParams } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { Icon } from '../components/ui/Icon'
import { PageTitle } from '../components/ui/PageTitle'
import { CheckoutForm } from '../features/bookings/CheckoutForm'
import { useBookings } from '../features/bookings/BookingProvider'
import { availableTickets, bookingRestriction } from '../features/events/catalog'
import { eventService } from '../services/eventService'
import styles from './BookingPages.module.css'

export function CheckoutPage() {
  const { eventId = '' } = useParams()
  const { items } = useBookings()
  const event = eventService.getEvent(eventId)

  if (!event) return (
    <div className="container page">
      <PageTitle text="ღონისძიება ვერ მოიძებნა"/>
      <EmptyState title="ღონისძიება ვერ მოიძებნა" detail="აირჩიე ღონისძიება კატალოგიდან."/>
    </div>
  )

  const tickets = availableTickets(event, items)
  const restriction = bookingRestriction(event) || (tickets.every((ticket) => ticket.remaining === 0) ? 'ბილეთები გაყიდულია' : '')

  return (
    <div className={`container page ${styles.bookingPage}`}>
      <PageTitle text="ბილეთის დაჯავშნა"/>
      <Link className="back-link" to={`/events/${event.id}`}><Icon name="left" size={18}/>ღონისძიებაზე დაბრუნება</Link>
      {restriction ? (
        <EmptyState title={restriction} detail="ამ ღონისძიებაზე ჯავშნის გაკეთება შეუძლებელია."
          to={`/events/${event.id}`} linkLabel="ღონისძიების ნახვა"/>
      ) : (
        <>
          <h1 className="page-heading">ბილეთის დაჯავშნა</h1>
          <p className={styles.demoNote}><Icon name="alert" size={20}/>ეს დემო ჯავშანია. გამოიყენე გამოგონილი სახელი და ელფოსტა.</p>
          <CheckoutForm key={event.id} event={event} tickets={tickets}/>
        </>
      )}
    </div>
  )
}
