import { Link } from 'react-router-dom'
import { budgetLabel } from '../data/destinations'
import type { Destination } from '../types'

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link to={`/places/${destination.id}`} className="card">
      <div className="card-photo">
        <img src={destination.image} alt="" />
      </div>
      <div className="card-body">
        <p className="eyebrow">
          {destination.country} · {destination.region}
        </p>
        <h3>{destination.name}</h3>
        <p>{destination.tagline}</p>
        <p className="meta">
          {budgetLabel(destination.budget)} · Best {destination.bestMonths}
        </p>
      </div>
    </Link>
  )
}
