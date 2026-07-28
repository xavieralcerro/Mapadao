import { useTheme } from '../context/ThemeContext'
import './Settings.css'

function Settings() {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <div className="hf-settings-page">
      <h1 className="hf-settings-title">Configuración</h1>

      <div className="hf-settings-card">
        <div className="hf-settings-row">
          <div>
            <div className="hf-settings-row-label">Modo de apariencia</div>
            <div className="hf-settings-row-desc">
              {isLight ? 'Modo claro activado' : 'Modo oscuro activado'}
            </div>
          </div>

          <button
            className={'hf-theme-switch' + (isLight ? ' hf-theme-switch-light' : '')}
            onClick={toggleTheme}
            role="switch"
            aria-checked={isLight}
            aria-label="Cambiar entre modo oscuro y claro"
          >
            <span className="hf-theme-switch-knob" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings