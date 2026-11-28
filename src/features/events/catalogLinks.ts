import { useLocation, useNavigate } from 'react-router'
import { readFilters } from './catalog'

export function catalogUrl(params: URLSearchParams) {
  const query = params.toString()
  return query ? `/?${query}` : '/'
}

export function categoryUrl(params: URLSearchParams, category: string) {
  const next = new URLSearchParams(params)
  if (category) next.set('category', category)
  else next.delete('category')
  return catalogUrl(next)
}

export function useCatalogNavigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'
  const params = new URLSearchParams(onHome ? location.search : '')
  const filters = readFilters(params)

  function showCatalog(url: string) {
    void navigate(url, { state: { showCatalog: true } })
  }

  return { filters, params, onHome, showCatalog }
}
