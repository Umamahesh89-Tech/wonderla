import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'

export default function CountryCard({ country }){
  const { user, lists, toggleBucket, toggleVisited } = useAuth()
  const userList = (user && lists[user.email]) || { bucket: [], visited: [] }
  const inBucket = userList.bucket.includes(country.cca3)
  const inVisited = userList.visited.includes(country.cca3)

  return (
    <div className="card country-card">
      <Link to={`/country/${country.cca3}`} className="flag-link">
        <img src={country.flags.svg || country.flags.png} alt="flag" />
      </Link>
      <div className="card-body">
        <h3>{country.name.common}</h3>
        <div className="muted small">{country.region} • Pop {country.population.toLocaleString()}</div>
        <div className="row actions">
          <button className="btn" onClick={() => toggleBucket(user.email, country.cca3)}>{inBucket ? '− Bucket' : '+ Bucket'}</button>
          <button className="btn ghost" onClick={() => toggleVisited(user.email, country.cca3)}>{inVisited ? '✓ Visited' : 'Mark'}</button>
        </div>
      </div>
    </div>
  )
}
