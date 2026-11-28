import { Icon } from '../../components/ui/Icon'
import { useFavorites } from './FavoritesProvider'
import styles from './FavoriteButton.module.css'

export function FavoriteButton({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  const { favorites, toggleFavorite } = useFavorites()
  const active = favorites.includes(id)

  return (
    <button type="button" className={`${styles.button} ${className}`} aria-pressed={active}
      aria-label={`რჩეული: ${title}`} title={active ? 'რჩეულებიდან ამოღება' : 'რჩეულებში დამატება'}
      onClick={() => toggleFavorite(id)}>
      <Icon name="heart" size={19}/>
    </button>
  )
}
