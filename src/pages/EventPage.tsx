import { Link, useParams } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { Icon } from '../components/ui/Icon'
import { PageTitle } from '../components/ui/PageTitle'
import { useBookings } from '../features/bookings/BookingProvider'
import { availableTickets, bookingRestriction } from '../features/events/catalog'
import { FavoriteButton } from '../features/favorites/FavoriteButton'
import { formatEventTime, formatPrice } from '../lib/format'
import { eventService } from '../services/eventService'
import styles from './EventPage.module.css'

export function EventPage() {
  const { eventId = '' } = useParams()
  const { items } = useBookings()
  const event = eventService.getEvent(eventId)

  if (!event) return (
    <div className="container page">
      <PageTitle text="ღონისძიება ვერ მოიძებნა"/>
      <EmptyState title="ღონისძიება ვერ მოიძებნა" detail="გადაამოწმე მისამართი ან აირჩიე ღონისძიება კატალოგიდან."/>
    </div>
  )

  const category = eventService.getCategory(event.categoryId)?.name
  const city = eventService.getCity(event.cityId)?.name
  const tickets = availableTickets(event, items)
  const restriction = bookingRestriction(event) || (tickets.every((ticket) => ticket.remaining === 0) ? 'ბილეთები გაყიდულია' : '')

  return (
    <div className="container page">
      <PageTitle text={event.title}/>
      <Link className="back-link" to="/"><Icon name="left" size={18}/>ღონისძიებები</Link>
      <div className={styles.titleRow}>
        <div>
          <p className={styles.category}>{category}</p>
          <h1 className="page-heading">{event.title}</h1>
        </div>
        <FavoriteButton id={event.id} title={event.title}/>
      </div>
      <div className={styles.layout}>
        <article className={styles.detail}>
          <img className={styles.image} src={event.imageUrl} alt={event.imageAlt} width="800" height="435"/>
          <div className={styles.facts}>
            <p><Icon name="calendar"/><time dateTime={event.startsAt}>{formatEventTime(event.startsAt, event.timeZone)}</time></p>
            <p><Icon name="pin"/><span><strong>{event.venue}</strong><br/>{city}, {event.address}</span></p>
          </div>
          <h2>ღონისძიების შესახებ</h2>
          <p className={styles.description}>{event.description}</p>
        </article>
        <aside className={styles.tickets} aria-labelledby="tickets-title">
          <h2 id="tickets-title">ბილეთები</h2>
          {tickets.length > 0 && (
            <ul>
              {tickets.map((ticket) => (
                <li key={ticket.id}>
                  <div><strong>{ticket.name}</strong>{ticket.remaining === 0 && <small>გაყიდულია</small>}</div>
                  <strong>{formatPrice(ticket.priceMinor)}</strong>
                </li>
              ))}
            </ul>
          )}
          {restriction ? <p className={styles.restriction}><Icon name="alert" size={20}/>{restriction}</p> : (
            <>
              <Link className="button button-primary" to={`/checkout/${event.id}`}><Icon name="ticket" size={20}/>ბილეთის დაჯავშნა</Link>
              <p className={styles.demo}>შესაძლებელია მხოლოდ დემო ჯავშანი.</p>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
