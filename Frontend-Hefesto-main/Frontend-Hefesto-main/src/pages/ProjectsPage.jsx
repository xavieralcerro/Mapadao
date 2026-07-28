import { useNavigate } from 'react-router-dom'
import { PiFolderFill, PiTrashFill, PiClockFill } from 'react-icons/pi'
import { useProjects } from '../context/ProjectsContext'
import './ProjectsPage.css'

function formatDate(iso) {
  const date = new Date(iso)
  return date.toLocaleDateString('es-HN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function ProjectsPage() {
  const { projects, isLoading, maxProjects, removeProject } = useProjects()
  const navigate = useNavigate()

  const handleOpen = (project) => {
    navigate(`/forja?proyecto=${project.id}`)
  }

  const handleDelete = async (e, project) => {
    e.stopPropagation()
    if (!confirm(`¿Borrar "${project.name}"? No se puede deshacer.`)) return
    await removeProject(project.id)
  }

  return (
    <div className="hf-projects-page">
      <h1 className="hf-projects-title">Tus proyectos</h1>
      <p className="hf-projects-subtitle">
        Continuá donde dejaste tu fragua · {projects.length}/{maxProjects} guardados
      </p>

      {isLoading && <p className="hf-projects-empty">Cargando…</p>}

      {!isLoading && projects.length === 0 && (
        <p className="hf-projects-empty">
          Todavía no guardaste ningún proyecto. Andá a "La Forja" o al "Panel", trabajá en tus
          archivos, y usá "Guardar en la fragua" para que aparezca acá.
        </p>
      )}

      <div className="hf-projects-grid">
        {projects.map((project) => (
          <button key={project.id} className="hf-project-card" onClick={() => handleOpen(project)}>
            <div className="hf-project-card-icon">
              <PiFolderFill />
            </div>
            <div className="hf-project-card-body">
              <span className="hf-project-card-name">{project.name}</span>
              <span className="hf-project-card-meta">
                <PiClockFill /> {formatDate(project.updatedAt)} · {project.fileCount} archivo(s)
              </span>
            </div>
            <span className="hf-project-card-delete" onClick={(e) => handleDelete(e, project)}>
              <PiTrashFill />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage