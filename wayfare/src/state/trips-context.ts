import { createContext, useContext } from 'react'
import type { Trip } from '../types'

export type TripsContextValue = {
  trips: Trip[]
  addTrip: (input: {
    destinationId: string
    startDate: string
    endDate: string
    travelers: number
    notes: string
  }) => Trip
  updateTrip: (trip: Trip) => void
  removeTrip: (id: string) => void
}

export const TripsContext = createContext<TripsContextValue | null>(null)

export function useTrips(): TripsContextValue {
  const value = useContext(TripsContext)
  if (!value) throw new Error('useTrips must be used within TripsProvider')
  return value
}
