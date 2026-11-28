import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Icon } from '../components/ui/Icon'
import { catalogUrl, categoryUrl, useCatalogNavigation } from '../features/events/catalogLinks'
import { useFavorites } from '../features/favorites/FavoritesProvider'
import { eventService } from '../services/eventService'
import styles from './Layout.module.css'

const links = [
  { to: '/favorites', label: 'რჩეულები', icon: 'heart' },
  { to: '/my-tickets', label: 'ჩემი ბილეთები', icon: 'ticket' },
]

const navCategories = [{ id: '', name: 'ყველა ღონისძიება' }, ...eventService.listCategories()]

function Brand() {
  return (
    <Link to="/" className={styles.brand} aria-label="EVENTO.GE — მთავარი">
      <img src="/logo.svg" width="38" height="38" alt=""/>
      <span>EVENTO<span className={styles.brandSuffix}>.GE</span></span>
    </Link>
  )
}

function Search({ initialValue, onSearch }: { initialValue: string; onSearch: (query: string) => void }) {
  const [value, setValue] = useState(initialValue)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form className={styles.search} role="search" onSubmit={submit}>
      <label className="sr-only" htmlFor="site-search">ღონისძიების ძიება</label>
      <input id="site-search" type="search" placeholder="მოძებნე ღონისძიება" value={value} onChange={(event) => setValue(event.target.value)}/>
      {value && (
        <button className={styles.clear} type="button" aria-label="ძიების გასუფთავება" onClick={() => {
          setValue('')
          if (initialValue) onSearch('')
        }}><Icon name="close" size={18}/></button>
      )}
      <button className={styles.searchButton} type="submit" aria-label="ძიება"><Icon name="search"/></button>
    </form>
  )
}

function Header() {
  const { filters, params, onHome, showCatalog } = useCatalogNavigation()

  const activeCategory = onHome && (filters.category || (!filters.query && !filters.city ? '' : null))

  function search(query: string) {
    if (query) params.set('q', query)
    else params.delete('q')
    showCatalog(catalogUrl(params))
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerRow}`}>
        <Brand/>
        <Search key={`${onHome}:${filters.query}`} initialValue={filters.query} onSearch={search}/>
        <nav aria-label="პირადი მენიუ" className={styles.account}>
          {links.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} aria-label={label} className={({ isActive }) => isActive ? styles.accountActive : undefined}>
              <Icon name={icon}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <nav className={styles.categoryBar} aria-label="ღონისძიების კატეგორიები">
        <div className={`container ${styles.categoryRow}`}>
          {navCategories.map(({ id, name }) => (
            <Link key={id} to={id ? categoryUrl(params, id) : '/'} state={{ showCatalog: true }}
              aria-current={id === activeCategory ? 'true' : undefined}
              className={id === activeCategory ? styles.categoryActive : undefined}>
              <Icon name={id || 'grid'} size={18}/>{name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export function Layout() {
  const { pathname, state } = useLocation()
  const previousPath = useRef(pathname)
  const { error } = useFavorites()

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (pathname === '/' && state?.showCatalog) return
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, state])

  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#main">შინაარსზე გადასვლა</a>
      <Header/>
      {error && <p className={`container ${styles.storageError}`} role="alert">{error}</p>}
      <main id="main" tabIndex={-1}><Outlet/></main>
      <footer className={styles.footer}>
        <div className={`container ${styles.footerRow}`}>
          <Brand/>
          <nav aria-label="ქვედა მენიუ" className={styles.footerNav}>
            <Link to="/" state={{ showCatalog: true }}>ღონისძიებები</Link>
            {links.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
        </div>
      </footer>
    </div>
  )
}
