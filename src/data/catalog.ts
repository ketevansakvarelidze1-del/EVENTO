import type { Category, City, Event, TicketType } from '../types/models'

export const cities: City[] = [
  { id: 'tbilisi', name: 'თბილისი' },
  { id: 'batumi', name: 'ბათუმი' },
  { id: 'kutaisi', name: 'ქუთაისი' },
]

export const categories: Category[] = [
  { id: 'music', name: 'მუსიკა' },
  { id: 'theater', name: 'თეატრი' },
  { id: 'cinema', name: 'კინო' },
  { id: 'sport', name: 'სპორტი' },
  { id: 'festival', name: 'ფესტივალები' },
  { id: 'technology', name: 'ტექნოლოგიები' },
]

const timeZone = 'Asia/Tbilisi'
const cycleLength = 21 * 24 * 60 * 60 * 1000
const firstCycle = Date.parse('2026-11-28T00:00:00+04:00')
const cycle = Math.max(0, Math.floor((Date.now() - firstCycle) / cycleLength))

function eventDate(date: string) {
  return new Date(Date.parse(date) + cycle * cycleLength).toISOString()
}

type EventEntry = Pick<Event, 'id' | 'title' | 'description' | 'imageAlt' | 'categoryId' | 'cityId' | 'venue' | 'address'> & {
  photo: string
  date: string
  featured?: boolean
  status?: Event['status']
}

const entries: EventEntry[] = [
  {
    id: 'tbilisi-at-night', title: 'თბილისი ღამით', photo: 'night', categoryId: 'music',
    cityId: 'tbilisi', venue: 'ელექტროსცენა', address: 'წერეთლის გამზირი 24',
    date: '2026-12-05T22:00:00+04:00', featured: true,
    imageAlt: 'მსმენელები კონცერტზე წითელი განათების ფონზე',
    description: 'ელექტრონული მუსიკის საღამო ძველ საწარმოო დარბაზში. კონცერტს ადგილობრივი მუსიკოსების ცოცხალი შესრულება გახსნის, საღამო კი დიჯეის სეტით გაგრძელდება.',
  },
  {
    id: 'batumi-jazz', title: 'ჯაზი ბათუმში', photo: 'jazz', categoryId: 'music',
    cityId: 'batumi', venue: 'სანაპიროს ჯაზკლუბი', address: 'ზურაბ გორგილაძის ქუჩა 12',
    date: '2026-12-11T20:00:00+04:00', featured: true,
    imageAlt: 'საქსოფონისტები სცენაზე',
    description: 'ჯაზის კვარტეტი შეასრულებს როგორც საკუთარ ნაწარმოებებს, ისე ცნობილი სტანდარტების ახალ ვერსიებს. შესვენების შემდეგ საღამო იმპროვიზაციით გაგრძელდება.',
  },
  {
    id: 'after-the-curtain', title: 'ფარდის მიღმა', photo: 'theater', categoryId: 'theater',
    cityId: 'tbilisi', venue: 'მცირე სცენა', address: 'დავით აღმაშენებლის გამზირი 37',
    date: '2026-12-13T19:00:00+04:00', featured: true,
    imageAlt: 'მოცეკვავეები თეატრის ჩაბნელებულ სცენაზე',
    description: 'თანამედროვე ცეკვის დადგმა ერთ თეატრალურ დასზე მოგვითხრობს. სპექტაკლი მოძრაობას, ცოცხალ მუსიკასა და სცენის მიღმა ჩაწერილ ხმებს აერთიანებს.',
  },
  {
    id: 'open-air', title: 'კინო ღია ცის ქვეშ', photo: 'screening', categoryId: 'cinema',
    cityId: 'batumi', venue: 'სანაპიროს ეზო', address: 'რუსთაველის გამზირი 28',
    date: '2026-12-16T19:30:00+04:00',
    imageAlt: 'მაყურებლები ღია ცის ქვეშ გამართულ კინოჩვენებაზე',
    description: 'მოკლემეტრაჟიანი ფილმების ჩვენება ღია ცის ქვეშ. ჩვენების შემდეგ მაყურებლებს შესაძლებლობა ექნებათ, ფილმებზე პროგრამის შემდგენლებს ესაუბრონ.',
  },
  {
    id: 'winter-court', title: 'ზამთრის საკალათბურთო თასი', photo: 'basketball', categoryId: 'sport',
    cityId: 'kutaisi', venue: 'რიონის სპორტის დარბაზი', address: 'ნიკეას ქუჩა 8',
    date: '2026-12-18T18:30:00+04:00',
    imageAlt: 'კალათბურთელები თამაშის დროს',
    description: 'სამოყვარულო საკალათბურთო ტურნირის ფინალური შეხვედრა. მთავარი მატჩის დაწყებამდე გაიმართება შეხვედრა მესამე ადგილისთვის.',
  },
  {
    id: 'rioni-festival', title: 'ფესტივალი რიონის პირას', photo: 'festival', categoryId: 'festival',
    cityId: 'kutaisi', venue: 'რიონის სცენა', address: 'თეთრი ხიდის მიმდებარე ტერიტორია',
    date: '2026-12-19T17:00:00+04:00', featured: true,
    imageAlt: 'მაყურებლები ფესტივალის სცენის წინ',
    description: 'ერთდღიანი ფესტივალი რიონის პირას. საღამოს პროგრამაშია ადგილობრივი ჯგუფების კონცერტები, ილუსტრაციების გამოფენა და დამოუკიდებელი გამომცემლობების ბაზრობა.',
  },
  {
    id: 'react-workshop', title: 'React-ის პრაქტიკული სახელოსნო', photo: 'workshop', categoryId: 'technology',
    cityId: 'tbilisi', venue: 'კოდის სახელოსნო', address: 'პეტრიაშვილის ქუჩა 6',
    date: '2026-12-20T12:00:00+04:00',
    imageAlt: 'სახელოსნოს მონაწილეები საერთო მაგიდასთან ლეპტოპებით',
    description: 'ორსაათიანი პრაქტიკული შეხვედრა მათთვის, ვინც უკვე იცნობს JavaScript-ის საფუძვლებს. მონაწილეები პატარა React აპლიკაციას ააწყობენ. თან იქონიე ლეპტოპი.',
  },
  {
    id: 'chamber-evening', title: 'კამერული მუსიკის საღამო', photo: 'chamber', categoryId: 'music',
    cityId: 'tbilisi', venue: 'კამერული დარბაზი', address: 'ჭავჭავაძის გამზირი 15',
    date: '2026-12-23T19:00:00+04:00',
    imageAlt: 'ჩელისტი ორკესტრთან ერთად სცენაზე',
    description: 'სიმებიანი კვარტეტი შეასრულებს კამერულ ნაწარმოებებს სხვადასხვა ეპოქიდან. თითოეული ნაწარმოების წინ მუსიკოსები მოკლედ გააცნობენ მსმენელს მის ისტორიას.',
  },
  {
    id: 'short-films', title: 'მოკლემეტრაჟიანი ფილმების საღამო', photo: 'cinema', categoryId: 'cinema',
    cityId: 'kutaisi', venue: 'რიონის კინოდარბაზი', address: 'წერეთლის ქუჩა 14',
    date: '2026-12-26T18:30:00+04:00', status: 'cancelled',
    imageAlt: 'მაყურებლები კინოდარბაზში',
    description: 'პროგრამა ახალგაზრდა რეჟისორების ხუთ ფილმს აერთიანებდა. დარბაზის გაუმართაობის გამო ჩვენება გაუქმდა.',
  },
  {
    id: 'forest-trail', title: 'სირბილი ტყის ბილიკზე', photo: 'trail', categoryId: 'sport',
    cityId: 'kutaisi', venue: 'სათაფლიის ბილიკის დასაწყისი', address: 'სოფელი ბანოჯა',
    date: '2027-01-09T10:00:00+04:00',
    imageAlt: 'მორბენალი ტყის ბილიკზე',
    description: 'ხუთკილომეტრიანი გარბენი ტყის მონიშნულ ბილიკზე. დაწყებამდე ჯგუფი ერთად გახურდება. მარშრუტი დამწყებ მორბენლებსაც შეეფერება.',
  },
  {
    id: 'small-stage', title: 'ამბავი პატარა სცენაზე', photo: 'stage', categoryId: 'theater',
    cityId: 'batumi', venue: 'ზღვის თეატრი', address: 'მაზნიაშვილის ქუჩა 19',
    date: '2027-01-16T16:00:00+04:00',
    imageAlt: 'წითელი ფარდები მცირე თეატრალურ სცენაზე',
    description: 'ოჯახური სპექტაკლი პატარა ქალაქის ბიბლიოთეკაზე, რომელიც ბავშვებმა დახურვას გადაარჩინეს. დადგმა ექვსი წლისა და უფროსი ასაკის მაყურებლებისთვისაა.',
  },
  {
    id: 'autumn-concert', title: 'შემოდგომის ბოლო კონცერტი', photo: 'concert', categoryId: 'music',
    cityId: 'batumi', venue: 'ნავსადგურის სცენა', address: 'ბაქოს ქუჩა 4',
    date: '2026-11-21T20:00:00+04:00',
    imageAlt: 'მაყურებლები ღია ცის ქვეშ გამართულ საღამოს კონცერტზე',
    description: 'შემოდგომის საკონცერტო პროგრამა ბათუმელი მუსიკოსების ერთობლივი გამოსვლით დასრულდა. საღამოს განმავლობაში ჯგუფებმა ახალი და ძველი სიმღერები შეასრულეს.',
  },
]

export const events: Event[] = entries.map(({ photo, date, featured = false, status = 'published', ...event }) => ({
  ...event,
  imageUrl: `/photos/${photo}.webp`,
  startsAt: eventDate(date),
  timeZone,
  status,
  featured,
}))

function ticket(eventId: string, kind: string, priceMinor: number, capacity: number, remaining = capacity): TicketType {
  return {
    id: `${eventId}-${kind}`,
    eventId,
    name: kind === 'standard' ? 'სტანდარტული' : 'წინა რიგი',
    priceMinor,
    currency: 'GEL',
    capacity,
    remaining,
  }
}

export const tickets: TicketType[] = [
  ticket('tbilisi-at-night', 'standard', 4500, 180, 74),
  ticket('tbilisi-at-night', 'front', 7500, 30, 12),
  ticket('batumi-jazz', 'standard', 3500, 60, 22),
  ticket('batumi-jazz', 'front', 5500, 15, 0),
  ticket('after-the-curtain', 'standard', 2800, 40, 16),
  ticket('after-the-curtain', 'front', 4200, 16, 8),
  ticket('open-air', 'standard', 0, 100, 43),
  ticket('winter-court', 'standard', 2000, 250, 0),
  ticket('rioni-festival', 'standard', 3000, 225, 140),
  ticket('react-workshop', 'standard', 0, 20, 8),
  ticket('chamber-evening', 'standard', 3200, 100, 25),
  ticket('short-films', 'standard', 1400, 60, 12),
  ticket('forest-trail', 'standard', 1500, 60, 34),
  ticket('small-stage', 'standard', 1800, 45, 17),
  ticket('autumn-concert', 'standard', 2400, 100, 21),
]
