import { Link, useParams } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { Icon } from '../components/ui/Icon'
import { PageTitle } from '../components/ui/PageTitle'
import { useBookings } from '../features/bookings/BookingProvider'
import { formatEventTime, formatPrice } from '../lib/format'
import type { Booking } from '../types/models'
import styles from './BookingPages.module.css'

function Receipt({ booking }: { booking: Booking }) {
  const snapshot = booking.eventSnapshot
  return (
    <dl className={styles.receipt}>
      <div><dt>ჯავშნის ნომერი</dt><dd className={styles.number}>{booking.id}</dd></div>
      <div><dt>თარიღი</dt><dd><time dateTime={snapshot.startsAt}>{formatEventTime(snapshot.startsAt, snapshot.timeZone, true)}</time></dd></div>
      <div><dt>ადგილი</dt><dd>{snapshot.venue}</dd></div>
      <div><dt>ბილეთის ტიპი</dt><dd>{snapshot.ticketTypeName}</dd></div>
      <div><dt>რაოდენობა</dt><dd>{booking.quantity}</dd></div>
      <div><dt>ჯამი</dt><dd>{formatPrice(booking.totalPriceMinor)}</dd></div>
    </dl>
  )
}

function BookingStorageError({ heading = 'h1' }: { heading?: 'h1' | 'h2' }) {
  return <EmptyState heading={heading} icon="alert" title="ჯავშნები ვერ ჩაიტვირთა"
    detail="შეამოწმე ბრაუზერის საცავის პარამეტრები და განაახლე გვერდი."/>
}

export function ConfirmationPage() {
  const { bookingId } = useParams()
  const { items, unavailable } = useBookings()
  const booking = items.find((item) => item.id === bookingId)

  return (
    <div className={`container page ${styles.confirmation}`}>
      <PageTitle text="ჯავშნის დადასტურება"/>
      {unavailable ? <BookingStorageError/> : booking ? (
        <article className={styles.confirmedCard}>
          <div className={styles.confirmHeading}>
            <span className="notice-icon"><Icon name="check" size={27}/></span>
            <div><h1 className="page-heading">დემო ჯავშანი დადასტურდა</h1><p>ამ ჯავშნით ღონისძიებაზე ვერ შეხვალ.</p></div>
          </div>
          <h2>{booking.eventSnapshot.title}</h2>
          <Receipt booking={booking}/>
          <div className={styles.actions}>
            <Link className="button button-primary" to="/my-tickets">ჩემი ბილეთები</Link>
            <Link className="button button-secondary" to="/">მთავარი გვერდი</Link>
          </div>
        </article>
      ) : <EmptyState title="ჯავშანი ვერ მოიძებნა" detail="ჯავშანი მხოლოდ იმ ბრაუზერში ჩანს, სადაც შეიქმნა."
        to="/my-tickets" linkLabel="ჩემი ბილეთები"/>}
    </div>
  )
}

export function MyTicketsPage() {
  const { items, unavailable } = useBookings()

  return (
    <div className={`container page ${styles.bookingPage}`}>
      <PageTitle text="ჩემი ბილეთები"/>
      <h1 className="page-heading">ჩემი ბილეთები</h1>
      <div className={styles.list}>
        {unavailable ? <BookingStorageError heading="h2"/> : items.length ? items.map((booking) => (
          <article className={styles.booking} key={booking.id}>
            <div className={styles.bookingTitle}>
              <h2>{booking.eventSnapshot.title}</h2>
              <p>დემო ჯავშანი</p>
            </div>
            <Receipt booking={booking}/>
            <Link className="button button-secondary" to={`/bookings/${booking.id}/confirmation`}>ჯავშნის ნახვა</Link>
          </article>
        )) : <EmptyState heading="h2" title="ჯავშნები ჯერ არ გაქვს" detail="აირჩიე ღონისძიება და გააკეთე დემო ჯავშანი."/>}
      </div>
    </div>
  )
}
