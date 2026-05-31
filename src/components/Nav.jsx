import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'

export default function Nav(){
  const { user, logout, lists } = useAuth()
  const nav = useNavigate()

  const handleLogout = () => {
    logout()
    nav('/login')
  }

  const count = user ? (lists[user.email]?.bucket?.length || 0) : 0

  return (
    <header className="nav">
      <div className="brand"><Link to="/">WanderLog</Link></div>
      <div className="nav-right">
        {user ? (
          <>
            <div className="muted small">{user.email}</div>
            <div className="badge">{count}</div>
            <button className="btn ghost small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn small">Login</Link>
        )}
      </div>
    </header>
  )
}
