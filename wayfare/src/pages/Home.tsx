import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DestinationCard } from '../components/DestinationCard'
import { destinations, vibes } from '../data/destinations'

export function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const featured = destinations.slice(0, 6)

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    navigate(`/explore?${params.toString()}`)
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A quieter way to plan</p>
          <h1>Find the place. Keep the days.</h1>
          <p className="lede">
            Browse a small catalog of cities and landscapes, then turn a destination into a trip with dates, a packing list, and a day-by-day plan.
          </p>
          <form className="search" onSubmit={onSearch}>
            <label className="sr-only" htmlFor="home-search">
              Search destinations
            </label>
            <input
              id="home-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Kyoto, coast, food…"
            />
            <button type="submit">Search</button>
          </form>
        </div>
        <div className="hero-photos" aria-hidden="true">
          <img src="/places/santorini.jpg" alt="" />
          <img src="/places/kyoto.jpg" alt="" />
          <img src="/places/banff.jpg" alt="" />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Start with a feeling</h2>
          <Link to="/explore">See every place</Link>
        </div>
        <div className="chip-row">
          {vibes.map((vibe) => (
            <Link key={vibe.id} className="chip" to={`/explore?vibe=${vibe.id}`}>
              {vibe.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Featured places</h2>
        </div>
        <div className="grid">
          {featured.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>
    </>
  )
}
