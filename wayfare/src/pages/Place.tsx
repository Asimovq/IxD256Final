import { Link, useParams } from 'react-router-dom'
import { budgetLabel, getDestination } from '../data/destinations'

export function Place() {
  const { id } = useParams()
  const destination = id ? getDestination(id) : undefined

  if (!destination) {
    return (
      <section className="section">
        <div className="empty">
          <h1>That place is not in the catalog</h1>
          <Link to="/explore">Back to explore</Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="place-hero">
        <img src={destination.image} alt={`${destination.name}, ${destination.country}`} />
        <div className="place-hero-copy">
          <p className="eyebrow">
            {destination.country} · {destination.region}
          </p>
          <h1>{destination.name}</h1>
          <p>{destination.tagline}</p>
        </div>
      </section>

      <section className="section place-layout">
        <div>
          <p className="lede">{destination.description}</p>
          <dl className="facts">
            <div>
              <dt>Best months</dt>
              <dd>{destination.bestMonths}</dd>
            </div>
            <div>
              <dt>Climate</dt>
              <dd>{destination.climate}</dd>
            </div>
            <div>
              <dt>Budget</dt>
              <dd>{budgetLabel(destination.budget)}</dd>
            </div>
          </dl>

          <h2>Highlights</h2>
          <ul className="highlights">
            {destination.highlights.map((highlight) => (
              <li key={highlight.title}>
                <strong>{highlight.title}</strong>
                <p>{highlight.detail}</p>
              </li>
            ))}
          </ul>

          <h2>A sample three days</h2>
          <ol className="sample-days">
            {destination.sampleDays.map((day) => (
              <li key={day.title}>
                <strong>{day.title}</strong>
                <p>{day.items.join(' · ')}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="plan-card">
          <h2>Plan this trip</h2>
          <p>Set dates and Wayfare will seed an itinerary and packing list from this place.</p>
          <Link className="button" to={`/plan/${destination.id}`}>
            Start planning
          </Link>
        </aside>
      </section>
    </>
  )
}
