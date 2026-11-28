import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '../../components/ui/Icon'
import { formatEventTime, formatPrice } from '../../lib/format'
import type { Event, TicketType } from '../../types/models'
import { MAX_TICKETS, totalPrice, validateFields } from './booking'
import { useBookings } from './BookingProvider'
import styles from './CheckoutForm.module.css'

export function CheckoutForm({ event, tickets }: { event: Event; tickets: TicketType[] }) {
  const { reserve } = useBookings()
  const navigate = useNavigate()
  const [selectedId, setSelectedId] = useState(() => tickets.find((ticket) => ticket.remaining > 0)?.id ?? '')
  const [quantity, setQuantity] = useState('1')
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [errors, setErrors] = useState<ReturnType<typeof validateFields>>({})
  const [saveError, setSaveError] = useState('')
  const [pending, setPending] = useState(false)
  const submitting = useRef(false)
  const ticket = tickets.find((type) => type.id === selectedId)
  const limit = Math.min(ticket?.remaining ?? 0, MAX_TICKETS)
  const count = Number(quantity)
  const total = ticket && Number.isInteger(count) && count >= 1 && count <= limit
    ? totalPrice(ticket.priceMinor, count)
    : null

  async function submit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault()
    if (submitting.current) return

    const fields = { customerName, customerEmail, quantity: count }
    const nextErrors = validateFields(fields, limit)
    setErrors(nextErrors)
    setSaveError('')

    const firstError = (['quantity', 'customerName', 'customerEmail'] as const).find((field) => nextErrors[field])
    if (firstError) {
      formEvent.currentTarget.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }
    if (!ticket) return

    submitting.current = true
    setPending(true)
    const result = await reserve({
      ...fields,
      eventId: event.id,
      ticketTypeId: ticket.id,
      unitPriceMinor: ticket.priceMinor,
    })

    if ('error' in result) {
      setSaveError(result.error)
      setPending(false)
      submitting.current = false
      return
    }

    void navigate(`/bookings/${result.booking.id}/confirmation`, { replace: true })
  }

  return (
    <form className={styles.layout} noValidate onSubmit={(formEvent) => { void submit(formEvent) }}>
      <fieldset className={styles.fields} disabled={pending}>
        <legend className="sr-only">ჯავშნის მონაცემები</legend>
        <div className={styles.field}>
          <label htmlFor="ticket-type">ბილეთის ტიპი</label>
          <select id="ticket-type" value={selectedId} onChange={(change) => {
            setSelectedId(change.target.value)
            setQuantity('1')
            setErrors((previous) => ({ ...previous, quantity: undefined }))
          }}>
            {tickets.map((type) => (
              <option key={type.id} value={type.id} disabled={type.remaining === 0}>
                {type.name} · {type.remaining === 0 ? 'გაყიდულია' : formatPrice(type.priceMinor)}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="quantity">რაოდენობა</label>
          <input id="quantity" name="quantity" type="number" inputMode="numeric" min="1" max={limit} step="1"
            required value={quantity} onChange={(change) => setQuantity(change.target.value)}
            aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? 'quantity-error' : 'quantity-limit'}/>
          <small id="quantity-limit">ხელმისაწვდომია მაქსიმუმ {limit} ბილეთი.</small>
          {errors.quantity && <p id="quantity-error" className={styles.error} role="alert">{errors.quantity}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="customer-name">სახელი და გვარი</label>
          <input id="customer-name" name="customerName" autoComplete="off" required value={customerName}
            onChange={(change) => setCustomerName(change.target.value)}
            aria-invalid={Boolean(errors.customerName)} aria-describedby={errors.customerName ? 'customer-name-error' : undefined}/>
          {errors.customerName && <p id="customer-name-error" className={styles.error} role="alert">{errors.customerName}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="customer-email">ელფოსტა</label>
          <input id="customer-email" name="customerEmail" type="email" autoComplete="off" required value={customerEmail}
            onChange={(change) => setCustomerEmail(change.target.value)}
            aria-invalid={Boolean(errors.customerEmail)} aria-describedby={errors.customerEmail ? 'customer-email-error' : undefined}/>
          {errors.customerEmail && <p id="customer-email-error" className={styles.error} role="alert">{errors.customerEmail}</p>}
        </div>
      </fieldset>
      <section className={styles.summary} aria-labelledby="summary-title">
        <img src={event.imageUrl} alt="" width="360" height="144"/>
        <div className={styles.summaryContent}>
          <h2 id="summary-title">{event.title}</h2>
          <p className={styles.when}><Icon name="calendar" size={17}/><time dateTime={event.startsAt}>{formatEventTime(event.startsAt, event.timeZone)}</time></p>
          <p className={styles.when}><Icon name="pin" size={17}/>{event.venue}</p>
          <dl className={styles.total}><dt>ჯამი</dt><dd>{total === null ? '—' : formatPrice(total)}</dd></dl>
          {saveError && <p className={styles.error} role="alert">{saveError}</p>}
          <button type="submit" className="button button-primary" disabled={pending} aria-busy={pending}>
            {pending ? 'ჯავშანი ინახება' : 'დემო ჯავშნის დადასტურება'}
          </button>
        </div>
      </section>
    </form>
  )
}
