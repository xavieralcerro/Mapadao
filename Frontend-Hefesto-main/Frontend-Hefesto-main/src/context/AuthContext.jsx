import { createContext, useContext, useState, useEffect } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext(null)
const STORAGE_KEY = 'hf-auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Al cargar la app, recupera la sesión guardada (si había una)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setToken(parsed.token)
        setUser(parsed.user)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  const persist = (token, user) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }))
  }

  const login = async (username, password) => {
    setError(null)
    try {
      const result = await authService.login(username, password)
      setToken(result.token)
      setUser(result.user)
      persist(result.token, result.user)
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const register = async (username, password) => {
    setError(null)
    try {
      const result = await authService.register(username, password)
      setToken(result.token)
      setUser(result.user)
      persist(result.token, result.user)
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const logoutUser = async () => {
    await authService.logout()
    setToken(null)
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isLoading,
    error,
    login,
    register,
    logout: logoutUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}