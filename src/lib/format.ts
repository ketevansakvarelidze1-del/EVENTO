const priceFormat = new Intl.NumberFormat('ka-GE', { maximumFractionDigits: 2 })
const months = [
  'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
  'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი',
]

function dateParts(startsAt: string, timeZone: string) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  })
  return Object.fromEntries(formatter.formatToParts(new Date(startsAt)).map(({ type, value }) => [type, value]))
}

export function formatPrice(minor: number) {
  return minor === 0 ? 'უფასო' : `${priceFormat.format(minor / 100)} ₾`
}

export function formatDate(startsAt: string, timeZone: string) {
  const { day, month } = dateParts(startsAt, timeZone)
  return `${Number(day)} ${months[Number(month) - 1]}`
}

export function formatEventTime(startsAt: string, timeZone: string, includeYear = false) {
  const { day, month, year, hour, minute } = dateParts(startsAt, timeZone)
  const date = `${Number(day)} ${months[Number(month) - 1]}${includeYear ? `, ${year}` : ''}`
  return `${date} · ${hour}:${minute}`
}
