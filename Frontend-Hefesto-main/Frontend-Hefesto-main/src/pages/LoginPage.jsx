import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/LogoHefesto0.3.png'
import logoName from '../assets/HefestoNombre1.png'
import './LoginPage.css'

function LoginPage() {
  const { login, register, error } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [localError, setLocalError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isRegister = mode === 'register'

  const handleToggleMode = () => {
    setMode((m) => (m === 'login' ? 'register' : 'login'))
    setLocalError(null)
    setPassword('')
    setConfirmPassword('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError(null)

    if (isRegister && password !== confirmPassword) {
      setLocalError('Las contraseñas no coinciden.')
      return
    }

    setIsSubmitting(true)
    const success = isRegister
      ? await register(username, password)
      : await login(username, password)
    setIsSubmitting(false)

    if (success) navigate('/')
  }

  const displayError = localError || error

  return (
    <div className="hf-login-page">
      <form className="hf-login-card" onSubmit={handleSubmit}>
        <div className="hf-login-brand">
          <img src={logo} alt="Logo Hefesto" className="hf-login-brand-icon" />
          <img src={logoName} alt="Hefesto" className="hf-login-brand-name" />
        </div>

        <p className="hf-login-subtitle">
          {isRegister ? 'Creá tu cuenta para empezar a forjar' : 'Iniciá sesión para entrar a tu fragua'}
        </p>

        <label className="hf-login-label" htmlFor="username">Usuario</label>
        <input
          id="username"
          className="hf-login-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoFocus
        />

        <label className="hf-login-label" htmlFor="password">Contraseña</label>
        <input
          id="password"
          className="hf-login-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {isRegister && (
          <>
            <label className="hf-login-label" htmlFor="confirmPassword">Confirmar contraseña</label>
            <input
              id="confirmPassword"
              className="hf-login-input"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </>
        )}

        {displayError && <p className="hf-login-error">{displayError}</p>}

        <button className="hf-login-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? (isRegister ? 'Creando cuenta…' : 'Ingresando…')
            : (isRegister ? 'Crear cuenta' : 'Ingresar')}
        </button>

        <button type="button" className="hf-login-toggle" onClick={handleToggleMode}>
          {isRegister ? '¿Ya tenés cuenta? Iniciá sesión' : '¿No tenés cuenta? Creá una'}
        </button>
      </form>
    </div>
  )
}

export default LoginPage