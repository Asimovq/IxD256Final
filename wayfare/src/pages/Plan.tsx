import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getDestination } from '../data/destinations'
import { addDays, nightCount, nightLabel, todayIso } from '../lib/dates'
import { useTrips } from '../state/trips-context'

export function Plan() {
  const { id } = useParams()
  const destination = id ? getDestination(id) : undefined
  const navigate = useNavigate()
  const { addTrip } = useTrips()
  const defaultStart = todayIso()
  const [startDate, setStartDate] = useState(defaultStart)
  const [endDate, setEndDate] = useState(addDays(defaultStart, 3))
  const [travelers, setTravelers] = useState(2)
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  const nights = useMemo(() => nightCount(startDate, endDate), [startDate, endDate])

  if (!destination) {
    return (
      <section className="section">
        <div className="empty">
          <h1>Choose a place first</h1>
          <Link to="/explore">Browse the catalog</Link>
        </div>
      </section>
    )
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!destination) return
    if (endDate < startDate) {
      setError('The return date needs to be on or after the start date.')
      return
    }
    if (nights > 20) {
      setError('Keep a trip to 21 days or fewer in this planner.')
      return
    }
    const trip = addTrip({
      destinationId: destination.id,
      startDate,
      endDate,
      travelers,
      notes,
    })
    navigate(`/trips/${trip.id}`)
  }

  return (
    <section className="section narrow">
      <p className="eyebrow">New trip</p>
      <h1>Plan {destination.name}</h1>
      <p className="lede">{destination.tagline}</p>
      <form className="stack-form" onSubmit={onSubmit}>
        <label>
          Start date
          <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required />
        </label>
        <label>
          End date
          <input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} required />
        </label>
        <label>
          Travelers
          <input
            type="number"
            min={1}
            max={12}
            value={travelers}
            onChange={(event) => setTravelers(Number(event.target.value))}
            required
          />
        </label>
        <label>
          Notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
            placeholder="Who is coming, what you want to skip, a restaurant to try…"
          />
        </label>
        <p className="meta">
          {nightLabel(nights)} · itinerary days include the start and end dates
        </p>
        {error ? <p className="error">{error}</p> : null}
        <button type="submit">Save trip</button>
      </form>
    </section>
  )
}
