import React, { useEffect, useState } from 'react'
import CountryCard from '../components/CountryCard'
import { useAuth } from '../auth'

export default function Explore() {
  const [countries, setCountries] = useState([])
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user, lists } = useAuth()

  useEffect(() => {
    setLoading(true)
    setError('')
    fetch('https://restcountries.com/v3.1/all?fields=name,cca3,flags,population,region,capital,area')
      .then(r => r.json())
      .then(data => setCountries(data))
      .catch(err => setError('Failed to load countries'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = countries.filter(c => {
    if (q && !c.name.common.toLowerCase().includes(q.toLowerCase())) return false
    if (region && c.region !== region) return false
    return true
  })

  const userList = (user && lists[user.email]) || { bucket: [], visited: [] }

  return (
    <div className="page explore">
      <div className="explore-header">
        <div>
          <input placeholder="Search countries" value={q} onChange={e=>setQ(e.target.value)} />
          <select value={region} onChange={e=>setRegion(e.target.value)}>
            <option value="">All regions</option>
            <option>Africa</option>
            <option>Americas</option>
            <option>Asia</option>
            <option>Europe</option>
            <option>Oceania</option>
          </select>
        </div>
        <div className="stats card">
          <div><strong>{userList.bucket.length}</strong><div className="muted">Bucket</div></div>
          <div><strong>{userList.visited.length}</strong><div className="muted">Visited</div></div>
        </div>
      </div>

      {loading && <div className="muted">Loading countries...</div>}
      {error && <div className="error">{error}</div>}

      <div className="grid">
        {filtered.map(c => (
          <CountryCard key={c.cca3} country={c} />
        ))}
      </div>
    </div>
  )
}
