import { NavLink } from 'react-router-dom'
import {
  PiGaugeFill,
  PiHammerFill,
  PiGearFill,
  PiFoldersFill,
  PiCaretDoubleLeftBold,
  PiCaretDoubleRightBold,
} from 'react-icons/pi'
import FileHistory from './FileHistory'
import { useProjects } from '../../context/ProjectsContext'
import logo from '../../assets/LogoHefesto0.3.png'
import logoName from '../../assets/HefestoNombre1.png'
import './Sidebar.css'

const NAV_ITEMS = [
  { to: '/', label: 'Panel', icon: PiGaugeFill, end: true },
  { to: '/proyectos', label: 'Tus Proyectos', icon: PiFoldersFill },
  { to: '/forja', label: 'La Forja', icon: PiHammerFill },
]

function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }) {
  const { projects, maxProjects } = useProjects()
  const forgeLevel = Math.round((projects.length / maxProjects) * 100)

  return (
    <>
      {isOpen && <div className="hf-sidebar-backdrop" onClick={onClose} />}

      <aside
        className={
          'hf-sidebar' +
          (isOpen ? ' hf-sidebar-open' : '') +
          (isCollapsed ? ' hf-sidebar-collapsed' : '')
        }
      >
        <button
          className="hf-sidebar-collapse-btn"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          {isCollapsed ? <PiCaretDoubleRightBold /> : <PiCaretDoubleLeftBold />}
        </button>

        <div className="hf-sidebar-brand">
          <img src={logo} alt="Logo Hefesto" className="hf-sidebar-brand-icon" />
          <img src={logoName} alt="Hefesto" className="hf-sidebar-brand-name" />
        </div>

        <nav className="hf-sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                'hf-sidebar-link' + (isActive ? ' hf-sidebar-link-active' : '')
              }
            >
              <Icon className="hf-sidebar-link-icon" />
              <span className="hf-sidebar-link-label">{label}</span>
            </NavLink>
          ))}
        </nav>

        <FileHistory />

        <NavLink
          to="/configuracion"
          onClick={onClose}
          className={({ isActive }) =>
            'hf-sidebar-link hf-sidebar-settings' + (isActive ? ' hf-sidebar-link-active' : '')
          }
        >
          <PiGearFill className="hf-sidebar-link-icon" />
          <span className="hf-sidebar-link-label">Configuración</span>
        </NavLink>

        <div
          className="hf-forge-gauge"
          title={`Nivel de fragua: ${projects.length}/${maxProjects} proyectos guardados`}
        >
          <div className="hf-forge-gauge-label">
            <span>Nivel de fragua</span>
            <span className="hf-forge-gauge-value">
              {projects.length}/{maxProjects}
            </span>
          </div>
          <div className="hf-forge-gauge-track">
            <div className="hf-forge-gauge-fill" style={{ width: `${forgeLevel}%` }} />
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar