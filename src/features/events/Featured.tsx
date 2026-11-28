import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { Icon } from '../../components/ui/Icon'
import { formatEventTime } from '../../lib/format'
import { eventService } from '../../services/eventService'
import type { Event } from '../../types/models'
import styles from './Featured.module.css'

export function Featured({ events }: { events: Event[] }) {
  const [index, setIndex] = useState(0)
  if (!events.length) return null

  const position = index % events.length
  const current = events[position]
  const next = events[(position + 1) % events.length]

  function step(direction: number) {
    setIndex((previous) => (previous + direction + events.length) % events.length)
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <section className={styles.featured} aria-labelledby="featured-title" onKeyDown={handleKey}>
      <div className={styles.heading}>
        <h2 id="featured-title">გამორჩეული ღონისძიებები</h2>
        {events.length > 1 && (
          <div className={styles.controls}>
            <span className={styles.count} aria-hidden="true">{String(position + 1).padStart(2, '0')} / {String(events.length).padStart(2, '0')}</span>
            <button type="button" aria-label="წინა ღონისძიება" onClick={() => step(-1)}><Icon name="left" size={19}/></button>
            <button type="button" aria-label="შემდეგი ღონისძიება" onClick={() => step(1)}><Icon name="right" size={19}/></button>
          </div>
        )}
      </div>
      <div className={`${styles.panels} ${events.length === 1 ? styles.singlePanel : ''}`}>
        <article className={styles.slide}>
          <img src={current.imageUrl} alt={current.imageAlt} width="1600" height="900"
            fetchPriority={position === 0 ? 'high' : 'auto'}/>
          <div className={styles.slideCopy} aria-live="polite">
            <p className={styles.category}>{eventService.getCategory(current.categoryId)?.name}</p>
            <h3>{current.title}</h3>
            <p className={styles.details}>
              <span><Icon name="calendar" size={18}/><time dateTime={current.startsAt}>{formatEventTime(current.startsAt, current.timeZone)}</time></span>
              <span><Icon name="pin" size={18}/>{current.venue}</span>
            </p>
            <Link to={`/events/${current.id}`} className="button button-primary">ღონისძიების ნახვა</Link>
          </div>
        </article>
        {events.length > 1 && (
          <button type="button" className={styles.preview} onClick={() => step(1)} aria-label={`შემდეგი: ${next.title}`}>
            <img src={next.imageUrl} alt="" width="480" height="780"/>
            <span className={styles.previewCopy}>
              <span className={styles.previewLabel}>შემდეგი</span>
              <span className={styles.previewTitle}>{next.title}</span>
              <span className={styles.previewDate}>{formatEventTime(next.startsAt, next.timeZone)}</span>
            </span>
          </button>
        )}
      </div>
      {events.length > 1 && (
        <div className={styles.indicators} role="group" aria-label="გამორჩეული ღონისძიების არჩევა">
          {events.map((event, slide) => (
            <button key={event.id} type="button" aria-label={event.title} aria-pressed={position === slide}
              onClick={() => setIndex(slide)}><span/></button>
          ))}
        </div>
      )}
    </section>
  )
}
