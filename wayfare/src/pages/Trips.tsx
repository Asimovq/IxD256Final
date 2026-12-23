import { Link } from 'react-router-dom'
import { getDestination } from '../data/destinations'
import { staySummary } from '../lib/dates'
import { useTrips } from '../state/trips-context'

export function Trips() {
  const { trips } = useTrips()

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Saved in this browser</p>
          <h1>My trips</h1>
        </div>
        <Link to="/explore">Plan another</Link>
      </div>

      {trips.length === 0 ? (
        <div className="empty">
          <h2>No trips yet</h2>
          <p>Pick a place, set dates, and Wayfare will keep the plan here.</p>
          <Link className="button" to="/explore">
            Explore places
          </Link>
        </div>
      ) : (
        <div className="trip-list">
          {trips.map((trip) => {
            const destination = getDestination(trip.destinationId)
            return (
              <Link key={trip.id} to={`/trips/${trip.id}`} className="trip-row">
                <img src={destination?.image ?? '/places/kyoto.jpg'} alt="" />
                <div>
                  <p className="eyebrow">{destination?.country ?? 'Unknown place'}</p>
                  <h2>{destination?.name ?? 'Untitled trip'}</h2>
                  <p>{staySummary(trip.startDate, trip.endDate, trip.travelers)}</p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}
