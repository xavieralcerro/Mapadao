import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

// Guarda la preferencia en localStorage para que no se pierda al recargar la página.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('hf-theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('hf-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>')
  return ctx
}