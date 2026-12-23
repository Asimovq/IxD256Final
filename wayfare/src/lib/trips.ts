import { getDestination } from '../data/destinations'
import type { ItineraryDay, PackingItem, Trip } from '../types'
import { eachDate } from './dates'

const STORAGE_KEY = 'wayfare.trips.v1'

function uid(): string {
  return crypto.randomUUID()
}

export function loadTrips(): Trip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Trip[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveTrips(trips: Trip[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips))
}

export function createTrip(input: {
  destinationId: string
  startDate: string
  endDate: string
  travelers: number
  notes: string
}): Trip {
  const destination = getDestination(input.destinationId)
  const dates = eachDate(input.startDate, input.endDate)
  const days: ItineraryDay[] = dates.map((date, index) => {
    const sample = destination?.sampleDays[index % (destination.sampleDays.length || 1)]
    return {
      date,
      title: sample?.title ?? `Day ${index + 1}`,
      items: (sample?.items ?? []).map((title, itemIndex) => ({
        id: uid(),
        time: itemIndex === 0 ? '09:00' : itemIndex === 1 ? '13:00' : '18:30',
        title,
        note: '',
      })),
    }
  })

  const packing: PackingItem[] = (destination?.packing ?? ['Passport', 'Phone charger']).map((label) => ({
    id: uid(),
    label,
    done: false,
  }))

  return {
    id: uid(),
    destinationId: input.destinationId,
    startDate: input.startDate,
    endDate: input.endDate,
    travelers: input.travelers,
    notes: input.notes,
    packing,
    days,
    createdAt: new Date().toISOString(),
  }
}
