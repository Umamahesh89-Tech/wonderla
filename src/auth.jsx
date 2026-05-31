import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('wl_token'))
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('wl_user') || 'null'))
  const [lists, setLists] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wl_lists') || '{}')
    } catch (e) {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('wl_token', token || '')
  }, [token])

  useEffect(() => {
    localStorage.setItem('wl_user', JSON.stringify(user || null))
  }, [user])

  useEffect(() => {
    localStorage.setItem('wl_lists', JSON.stringify(lists))
  }, [lists])

  const login = (token, email) => {
    setToken(token)
    setUser({ email })
    if (!lists[email]) setLists(prev => ({ ...prev, [email]: { bucket: [], visited: [] } }))
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const toggleBucket = (email, code) => {
    setLists(prev => {
      const userList = prev[email] || { bucket: [], visited: [] }
      const inBucket = userList.bucket.includes(code)
      const bucket = inBucket ? userList.bucket.filter(c => c !== code) : [code, ...userList.bucket]
      return { ...prev, [email]: { ...userList, bucket } }
    })
  }

  const toggleVisited = (email, code) => {
    setLists(prev => {
      const userList = prev[email] || { bucket: [], visited: [] }
      const inVisited = userList.visited.includes(code)
      const visited = inVisited ? userList.visited.filter(c => c !== code) : [code, ...userList.visited]
      return { ...prev, [email]: { ...userList, visited } }
    })
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, lists, toggleBucket, toggleVisited }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
