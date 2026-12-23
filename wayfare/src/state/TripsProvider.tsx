import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createTrip, loadTrips, saveTrips } from '../lib/trips'
import type { Trip } from '../types'
import { TripsContext, type TripsContextValue } from './trips-context'

export function TripsProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() => loadTrips())

  useEffect(() => {
    saveTrips(trips)
  }, [trips])

  const value = useMemo<TripsContextValue>(
    () => ({
      trips,
      addTrip: (input) => {
        const trip = createTrip(input)
        setTrips((current) => [trip, ...current])
        return trip
      },
      updateTrip: (trip) => {
        setTrips((current) => current.map((item) => (item.id === trip.id ? trip : item)))
      },
      removeTrip: (id) => {
        setTrips((current) => current.filter((item) => item.id !== id))
      },
    }),
    [trips],
  )

  return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>
}
