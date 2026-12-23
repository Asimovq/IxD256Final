import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DestinationCard } from '../components/DestinationCard'
import { destinations, regions, vibes } from '../data/destinations'
import type { Destination, Region, Vibe } from '../types'

export function Explore() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const vibe = (params.get('vibe') ?? '') as Vibe | ''
  const region = (params.get('region') ?? '') as Region | ''
  const budget = params.get('budget') ?? ''

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return destinations.filter((destination) => {
      const matchesQuery =
        needle === '' ||
        [destination.name, destination.country, destination.tagline, destination.region, ...destination.vibes]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      const matchesVibe = vibe === '' || destination.vibes.includes(vibe)
      const matchesRegion = region === '' || destination.region === region
      const matchesBudget = budget === '' || String(destination.budget) === budget
      return matchesQuery && matchesVibe && matchesRegion && matchesBudget
    })
  }, [query, vibe, region, budget])

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1>Explore places</h1>
        </div>
        <p className="meta">{results.length === 1 ? '1 place' : `${results.length} places`}</p>
      </div>

      <div className="filters">
        <label>
          Search
          <input value={query} onChange={(event) => update('q', event.target.value)} placeholder="City, country, or mood" />
        </label>
        <label>
          Region
          <select value={region} onChange={(event) => update('region', event.target.value)}>
            <option value="">Any region</option>
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Budget
          <select value={budget} onChange={(event) => update('budget', event.target.value)}>
            <option value="">Any budget</option>
            <option value="1">Easy on the wallet</option>
            <option value="2">Mid-range</option>
            <option value="3">Splurge-friendly</option>
          </select>
        </label>
      </div>

      <div className="chip-row">
        <button type="button" className={vibe === '' ? 'chip active' : 'chip'} onClick={() => update('vibe', '')}>
          All moods
        </button>
        {vibes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={vibe === item.id ? 'chip active' : 'chip'}
            onClick={() => update('vibe', item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="empty">
          <h2>No places match those filters</h2>
          <p>Clear a filter or try a broader search.</p>
        </div>
      ) : (
        <div className="grid">
          {results.map((destination: Destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}
    </section>
  )
}
