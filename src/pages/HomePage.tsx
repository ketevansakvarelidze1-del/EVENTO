import { useEffect, useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { Icon } from '../components/ui/Icon'
import { PageTitle } from '../components/ui/PageTitle'
import { useBookings } from '../features/bookings/BookingProvider'
import { bookingRestriction, filterEvents, readFilters, startingPrice } from '../features/events/catalog'
import { categoryUrl } from '../features/events/catalogLinks'
import { EventCards } from '../features/events/EventCards'
import { Featured } from '../features/events/Featured'
import { eventService } from '../services/eventService'
import styles from './HomePage.module.css'

const cities = eventService.listCities()
const categories = eventService.listCategories()
const events = eventService.listEvents()
const sortOptions = [
  { id: 'date_asc', name: 'თარიღის მიხედვით' },
  { id: 'price_asc', name: 'ფასი ზრდადობით' },
  { id: 'price_desc', name: 'ფასი კლებადობით' },
]

function FilterSelect({ label, name, icon, value, options, onChange }: {
  label: string
  name: string
  icon: string
  value: string
  options: { id: string; name: string }[]
  onChange: (value: string) => void
}) {
  return (
    <div className={styles.select}>
      <label className="sr-only" htmlFor={`catalog-${name}`}>{label}</label>
      <Icon name={icon} size={19}/>
      <select id={`catalog-${name}`} name={name} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
      </select>
      <span className={styles.chevron}><Icon name="down" size={17}/></span>
    </div>
  )
}

export function HomePage() {
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const heading = useRef<HTMLHeadingElement>(null)
  const { items: bookings } = useBookings()
  const filters = readFilters(params)
  const featured = events.filter((event) => event.featured && !bookingRestriction(event) && startingPrice(event, bookings) !== null)
  const results = filterEvents(events, filters, bookings)
  const filtered = Boolean(filters.query || filters.city || filters.category || filters.sort !== 'date_asc')

  useEffect(() => {
    if (location.state?.showCatalog) {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'start' })
    }
  }, [location.key, location.state])

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value && value !== 'date_asc') next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <div className={`container ${styles.home}`}>
      <PageTitle text="ღონისძიებები"/>
      <h1 className="sr-only">EVENTO.GE — ღონისძიებები</h1>
      <Featured events={featured}/>
      <nav className={styles.shortcuts} aria-label="კატალოგის მალსახმობები">
        {categories.map((category) => (
          <Link key={category.id} to={categoryUrl(params, filters.category === category.id ? '' : category.id)}
            state={{ showCatalog: true }} aria-current={filters.category === category.id ? 'true' : undefined}>
            <span className={`${styles.categoryIcon} ${styles[category.id]}`}><Icon name={category.id} size={27}/></span>
            <span>{category.name}</span>
          </Link>
        ))}
      </nav>
      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.catalogHeading}>
          <h2 id="catalog-title" ref={heading} tabIndex={-1}>ღონისძიებები</h2>
          <p aria-live="polite">{results.length} ღონისძიება</p>
        </div>
        <div className={styles.filterRow}>
          <FilterSelect label="ქალაქი" name="city" icon="pin" value={filters.city}
            options={[{ id: '', name: 'ყველა ქალაქი' }, ...cities]} onChange={(value) => update('city', value)}/>
          <FilterSelect label="კატეგორია" name="category" icon="grid" value={filters.category}
            options={[{ id: '', name: 'ყველა კატეგორია' }, ...categories]} onChange={(value) => update('category', value)}/>
          <FilterSelect label="დალაგება" name="sort" icon="sort" value={filters.sort}
            options={sortOptions} onChange={(value) => update('sort', value)}/>
          {filtered && <button className={styles.reset} type="button" onClick={() => setParams({})}>ფილტრების გასუფთავება</button>}
        </div>
        {results.length ? <EventCards results={results}/> : (
          <div className={styles.noResults}>
            <EmptyState heading="h2" icon="search" title="ღონისძიება ვერ მოიძებნა"
              detail="სცადე სხვა საძიებო სიტყვა ან შეცვალე ფილტრები."
              linkLabel="ყველა ღონისძიების ნახვა"/>
          </div>
        )}
      </section>
    </div>
  )
}
