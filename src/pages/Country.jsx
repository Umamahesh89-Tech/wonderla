import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../auth'

export default function Country() {
  const { code } = useParams()
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user, lists, toggleBucket, toggleVisited } = useAuth()

  useEffect(() => {
    setLoading(true)
    fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,cca3,flags,population,region,capital,area,languages`) 
      .then(r => r.json())
      .then(data => setCountry(data[0] || data))
      .catch(() => setError('Failed to load'))
      .finally(() => setLoading(false))
  }, [code])

  if (loading) return <div className="muted">Loading...</div>
  if (error) return <div className="error">{error}</div>
  if (!country) return <div className="muted">Country not found</div>

  const userList = (user && lists[user.email]) || { bucket: [], visited: [] }
  const inBucket = userList.bucket.includes(country.cca3)
  const inVisited = userList.visited.includes(country.cca3)

  return (
    <div className="page country-detail">
      <Link to="/" className="btn ghost">← Back</Link>
      <div className="card detail">
        <div className="flag"><img src={country.flags.svg || country.flags.png} alt="flag"/></div>
        <div className="info">
          <h2>{country.name.common}</h2>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Capital:</strong> {country.capital?.[0] || '—'}</p>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Area:</strong> {country.area?.toLocaleString()} km²</p>
          <p><strong>Languages:</strong> {country.languages ? Object.values(country.languages).join(', ') : '—'}</p>

          <div className="row">
            <button className="btn" onClick={() => toggleBucket(user.email, country.cca3)}>
              {inBucket ? 'Remove from Bucket' : 'Add to Bucket'}
            </button>
            <button className="btn ghost" onClick={() => toggleVisited(user.email, country.cca3)}>
              {inVisited ? 'Unmark Visited' : 'Mark as Visited'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
