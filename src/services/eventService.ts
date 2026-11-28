import { categories, cities, events, tickets } from '../data/catalog'

export const eventService = {
  listEvents: () => events,
  getEvent: (id: string) => events.find((event) => event.id === id),
  listCities: () => cities,
  listCategories: () => categories,
  getCity: (id: string) => cities.find((city) => city.id === id),
  getCategory: (id: string) => categories.find((category) => category.id === id),
  listTicketTypes: (eventId: string) => tickets.filter((ticket) => ticket.eventId === eventId),
}
