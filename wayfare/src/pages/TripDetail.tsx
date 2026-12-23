import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getDestination } from '../data/destinations'
import { formatDay, staySummary } from '../lib/dates'
import { useTrips } from '../state/trips-context'
import type { ItineraryItem, Trip } from '../types'

export function TripDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { trips, updateTrip, removeTrip } = useTrips()
  const trip = trips.find((item) => item.id === id)
  const destination = trip ? getDestination(trip.destinationId) : undefined
  const [itemTitle, setItemTitle] = useState('')
  const [itemDay, setItemDay] = useState('')
  const [packLabel, setPackLabel] = useState('')
  const [itemError, setItemError] = useState('')

  if (!trip) {
    return (
      <section className="section">
        <div className="empty">
          <h1>That trip is not saved here</h1>
          <Link to="/trips">Back to my trips</Link>
        </div>
      </section>
    )
  }

  const currentTrip = trip
  const selectedDay = itemDay || currentTrip.days[0]?.date || ''

  function patch(next: Trip) {
    updateTrip(next)
  }

  function addItem(event: FormEvent) {
    event.preventDefault()
    const title = itemTitle.trim()
    if (!title) {
      setItemError('Write what you want to do that day.')
      return
    }
    setItemError('')
    const date = selectedDay
    if (!date) return
    const item: ItineraryItem = {
      id: crypto.randomUUID(),
      time: '12:00',
      title,
      note: '',
    }
    patch({
      ...currentTrip,
      days: currentTrip.days.map((day) => (day.date === date ? { ...day, items: [...day.items, item] } : day)),
    })
    setItemTitle('')
  }

  function addPacking(event: FormEvent) {
    event.preventDefault()
    const label = packLabel.trim()
    if (!label) return
    patch({
      ...currentTrip,
      packing: [...currentTrip.packing, { id: crypto.randomUUID(), label, done: false }],
    })
    setPackLabel('')
  }

  return (
    <>
      <section className="place-hero compact">
        <img src={destination?.image ?? '/places/kyoto.jpg'} alt="" />
        <div className="place-hero-copy">
          <p className="eyebrow">{destination?.country ?? 'Trip'}</p>
          <h1>{destination?.name ?? 'Saved trip'}</h1>
          <p className="trip-summary">{staySummary(currentTrip.startDate, currentTrip.endDate, currentTrip.travelers)}</p>
        </div>
      </section>

      <section className="section trip-detail">
        <div>
          <div className="section-head">
            <h2>Itinerary</h2>
          </div>
          {currentTrip.days.map((day) => (
            <article key={day.date} className="day-card">
              <header>
                <p className="eyebrow">{formatDay(day.date)}</p>
                <h3>{day.title}</h3>
              </header>
              <ul>
                {day.items.map((item) => (
                  <li key={item.id}>
                    <label className="time-field">
                      <span className="sr-only">Time</span>
                      <input
                        type="time"
                        value={item.time}
                        onChange={(event) =>
                          patch({
                            ...currentTrip,
                            days: currentTrip.days.map((entry) =>
                              entry.date === day.date
                                ? {
                                    ...entry,
                                    items: entry.items.map((row) =>
                                      row.id === item.id ? { ...row, time: event.target.value } : row,
                                    ),
                                  }
                                : entry,
                            ),
                          })
                        }
                      />
                    </label>
                    <div className="item-title">
                      <strong>{item.title}</strong>
                    </div>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() =>
                        patch({
                          ...currentTrip,
                          days: currentTrip.days.map((entry) =>
                            entry.date === day.date
                              ? { ...entry, items: entry.items.filter((row) => row.id !== item.id) }
                              : entry,
                          ),
                        })
                      }
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <form className="inline-form" onSubmit={addItem}>
            <label>
              Add to day
              <select value={selectedDay} onChange={(event) => setItemDay(event.target.value)}>
                {currentTrip.days.map((day) => (
                  <option key={day.date} value={day.date}>
                    {formatDay(day.date)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Plan
              <input
                value={itemTitle}
                maxLength={120}
                onChange={(event) => {
                  setItemTitle(event.target.value)
                  if (itemError) setItemError('')
                }}
                placeholder="Museum, train, dinner…"
              />
            </label>
            <button type="submit">Add</button>
          </form>
          {itemError ? <p className="error">{itemError}</p> : null}
        </div>

        <aside>
          <div className="plan-card">
            <h2>Packing</h2>
            <ul className="pack-list">
              {currentTrip.packing.map((item) => (
                <li key={item.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() =>
                        patch({
                          ...currentTrip,
                          packing: currentTrip.packing.map((row) =>
                            row.id === item.id ? { ...row, done: !row.done } : row,
                          ),
                        })
                      }
                    />
                    <span className={item.done ? 'done' : undefined}>{item.label}</span>
                  </label>
                </li>
              ))}
            </ul>
            <form className="inline-form stacked" onSubmit={addPacking}>
              <label>
                Add item
                <input value={packLabel} onChange={(event) => setPackLabel(event.target.value)} placeholder="Adapter, book…" />
              </label>
              <button type="submit">Add</button>
            </form>
          </div>

          <div className="plan-card">
            <h2>Notes</h2>
            <textarea
              rows={6}
              value={currentTrip.notes}
              onChange={(event) => patch({ ...currentTrip, notes: event.target.value })}
              placeholder="Reservations, reminders, who to meet…"
            />
          </div>

          <button
            type="button"
            className="danger"
            onClick={() => {
              if (!window.confirm('Delete this trip? This removes it from this browser.')) return
              removeTrip(currentTrip.id)
              navigate('/trips')
            }}
          >
            Delete trip
          </button>
        </aside>
      </section>
    </>
  )
}
