import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (e, mode = 'login') => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const url = mode === 'login' ? 'https://reqres.in/api/login' : 'https://reqres.in/api/register'
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()

      if (res.ok) {
        login(data.token, email)
        navigate('/')
        return
      }

      // Reqres returns errors for most test emails on register.
      // Gracefully fallback for Sign Up: create a local-only token so the user can continue.
      if (mode === 'register') {
        const fakeToken = 'local-' + Date.now()
        login(fakeToken, email)
        navigate('/')
        return
      }

      setError(data.error || 'Auth failed')
    } catch (err) {
      setError(err.message || 'Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page auth">
      <form onSubmit={submit} className="card auth-card">
        <h2>WanderLog</h2>
        <p className="muted">Your travel bucket list, powered by real-world data.</p>

        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="eve.holt@reqres.in" />
        <label>Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" />

        {error && <div className="error">{error}</div>}

        <div className="row">
          <button className="btn" onClick={(e) => submit(e, 'login')} disabled={loading}>Login</button>
          <button className="btn ghost" onClick={(e) => submit(e, 'register')} disabled={loading}>Sign Up</button>
        </div>

        <p className="muted small">Test credentials: eve.holt@reqres.in / any password</p>
      </form>
    </div>
  )
}
