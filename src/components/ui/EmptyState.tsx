import { Link } from 'react-router'
import { Icon } from './Icon'

interface EmptyStateProps {
  title: string
  detail: string
  icon?: string
  heading?: 'h1' | 'h2'
  to?: string
  linkLabel?: string
}

export function EmptyState({ title, detail, icon = 'ticket', heading: Heading = 'h1', to = '/', linkLabel = 'ღონისძიებების ნახვა' }: EmptyStateProps) {
  return (
    <section className="empty-state">
      <span className="notice-icon"><Icon name={icon} size={26}/></span>
      <Heading>{title}</Heading>
      <p>{detail}</p>
      <Link className="button button-primary" to={to}>{linkLabel}</Link>
    </section>
  )
}
