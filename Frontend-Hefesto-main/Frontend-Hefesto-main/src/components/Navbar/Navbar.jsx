import { useState } from 'react'
import {
  PiMagnifyingGlassBold,
  PiBellFill,
  PiCaretDownBold,
  PiFileCodeFill,
  PiTerminalWindowFill,
  PiFileFill,
  PiSignOutBold,
  PiListBold,
} from 'react-icons/pi'
import { useCompiler } from '../../context/CompilerContext'
import { useAuth } from '../../context/AuthContext'
import { useProjects } from '../../context/ProjectsContext'
import './Navbar.css'

const ICONS = {
  source: PiFileCodeFill,
  executable: PiTerminalWindowFill,
  unknown: PiFileFill,
}

function Navbar({ onToggleSidebar }) {
  const { files, searchQuery, setSearchQuery, selectFile } = useCompiler()
  const { user, logout } = useAuth()
  const { projects, maxProjects } = useProjects()
  const [isFocused, setIsFocused] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const query = searchQuery.trim().toLowerCase()
  const results = query ? files.filter((f) => f.file.name.toLowerCase().includes(query)) : []
  const showDropdown = isFocused && query.length > 0

  const handleSelect = (item) => {
    if (item.isEditable) selectFile(item.id)
    setSearchQuery('')
    setIsFocused(false)
  }

  const initials = (user?.displayName || 'U').slice(0, 2).toUpperCase()

  return (
    <header className="hf-navbar">
      <button className="hf-navbar-hamburger" onClick={onToggleSidebar} aria-label="Abrir menú">
        <PiListBold />
      </button>

      <div className="hf-navbar-search-wrap">
        <div className="hf-navbar-search">
          <PiMagnifyingGlassBold className="hf-navbar-search-icon" />
          <input
            type="text"
            placeholder="Buscar archivos del historial…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
          />
        </div>

        {showDropdown && (
          <div className="hf-search-dropdown">
            {results.length === 0 && (
              <p className="hf-search-dropdown-empty">
                Ningún archivo coincide con "{searchQuery}".
              </p>
            )}
            {results.map((item) => {
              const Icon = ICONS[item.category]
              return (
                <button
                  key={item.id}
                  className="hf-search-dropdown-item"
                  disabled={!item.isEditable}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(item)}
                >
                  <Icon className="hf-search-dropdown-icon" />
                  <span className="hf-search-dropdown-name">{item.file.name}</span>
                  <span className="hf-search-dropdown-label">{item.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      <div className="hf-navbar-actions">
        <button className="hf-navbar-icon-btn" aria-label="Notificaciones">
          <PiBellFill />
          <span className="hf-navbar-badge" />
        </button>

        <div className="hf-navbar-user-wrap">
          <button className="hf-navbar-user" onClick={() => setIsUserMenuOpen((o) => !o)}>
            <span className="hf-navbar-avatar">{initials}</span>
            <span className="hf-navbar-username">{user?.displayName || 'Usuario'}</span>
            <PiCaretDownBold className="hf-navbar-caret" />
          </button>

          {isUserMenuOpen && (
            <div className="hf-navbar-user-menu">
              <div className="hf-navbar-user-info">
                <span className="hf-navbar-avatar hf-navbar-avatar-lg">{initials}</span>
                <div className="hf-navbar-user-info-text">
                  <span className="hf-navbar-user-info-name">{user?.displayName || 'Usuario'}</span>
                  <span className="hf-navbar-user-info-username">@{user?.username || '—'}</span>
                </div>
              </div>

              <div className="hf-navbar-user-info-stat">
                Proyectos guardados: {projects.length}/{maxProjects}
              </div>

              <div className="hf-navbar-user-menu-divider" />

              <button className="hf-navbar-user-menu-item" onClick={logout}>
                <PiSignOutBold />
                <span>Cerrar sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar