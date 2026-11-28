import { Link } from 'react-router'
import { Icon } from '../../components/ui/Icon'
import { formatDate, formatPrice } from '../../lib/format'
import { eventService } from '../../services/eventService'
import type { Event } from '../../types/models'
import { FavoriteButton } from '../favorites/FavoriteButton'
import { bookingRestriction } from './catalog'
import styles from './EventCards.module.css'

export function EventCards({ results }: { results: { event: Event; price: number | null }[] }) {
  return (
    <ul className={styles.grid}>
      {results.map(({ event, price }, index) => {
        const category = eventService.getCategory(event.categoryId)?.name
        const city = eventService.getCity(event.cityId)?.name
        const restriction = bookingRestriction(event)

        return (
          <li key={event.id} className={styles.card}>
            <Link to={`/events/${event.id}`} className={styles.link}>
              <img className={styles.image} src={event.imageUrl} alt={event.imageAlt}
                width="360" height="216" loading={index < 4 ? undefined : 'lazy'} decoding="async"/>
              <div className={styles.content}>
                <p className={styles.metadata}>
                  <time dateTime={event.startsAt}>{formatDate(event.startsAt, event.timeZone)}</time>
                  <span aria-hidden="true">·</span><span>{category}</span>
                </p>
                <h3>{event.title}</h3>
                <p className={styles.venue}><Icon name="pin" size={15}/>{city} · {event.venue}</p>
                <p className={styles.price}>
                  {restriction || (price === null ? 'გაყიდულია' : price === 0 ? 'უფასო' : `${formatPrice(price)}-დან`)}
                </p>
              </div>
            </Link>
            <FavoriteButton id={event.id} title={event.title} className={styles.favorite}/>
          </li>
        )
      })}
    </ul>
  )
}
