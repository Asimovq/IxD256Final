export type Vibe = 'city' | 'coast' | 'nature' | 'food' | 'culture'
export type Region = 'Europe' | 'Asia' | 'Africa' | 'Americas' | 'Oceania'
export type Budget = 1 | 2 | 3

export type Destination = {
  id: string
  name: string
  country: string
  region: Region
  tagline: string
  description: string
  image: string
  climate: string
  budget: Budget
  bestMonths: string
  vibes: Vibe[]
  highlights: { title: string; detail: string }[]
  sampleDays: { title: string; items: string[] }[]
  packing: string[]
}

export type ItineraryItem = {
  id: string
  time: string
  title: string
  note: string
}

export type ItineraryDay = {
  date: string
  title: string
  items: ItineraryItem[]
}

export type PackingItem = {
  id: string
  label: string
  done: boolean
}

export type Trip = {
  id: string
  destinationId: string
  startDate: string
  endDate: string
  travelers: number
  notes: string
  packing: PackingItem[]
  days: ItineraryDay[]
  createdAt: string
}
