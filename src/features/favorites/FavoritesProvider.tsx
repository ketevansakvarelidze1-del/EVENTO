import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { writeItems } from '../../lib/storage'
import { favoritesReducer, FAVORITES_KEY, readFavorites } from './favorites'

interface FavoritesContextValue {
  favorites: string[]
  toggleFavorite: (id: string) => void
  error: string
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, dispatch] = useReducer(favoritesReducer, undefined, () => readFavorites().items)
  const [error, setError] = useState('')

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === FAVORITES_KEY || event.key === null) {
        dispatch({ type: 'reloaded', items: readFavorites().items })
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function toggleFavorite(id: string) {
    const stored = readFavorites()
    const next = favoritesReducer(stored.items, { type: stored.items.includes(id) ? 'removed' : 'added', id })

    if (stored.unavailable || !writeItems(FAVORITES_KEY, next)) {
      setError('რჩეულების სია ვერ შეინახა. სცადე ხელახლა.')
      return
    }

    setError('')
    dispatch({ type: 'reloaded', items: next })
  }

  return <FavoritesContext.Provider value={{ favorites, toggleFavorite, error }}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('FavoritesProvider is required.')
  return context
}
