import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'
import * as projectsService from '../services/projectsService'

const ProjectsContext = createContext(null)

// Límite actual por cuenta. Más adelante, cuando existan cuentas pagas,
// este número debería depender del plan del usuario (vendría de la API)
// en vez de estar fijo acá — por ahora lo dejamos simple.
export const MAX_PROJECTS = 6

export function ProjectsProvider({ children }) {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (!user) {
      setProjects([])
      setIsLoading(false)
      return
    }
    setIsLoading(true)
    const data = await projectsService.listProjects(user.id)
    setProjects(data)
    setIsLoading(false)
  }, [user])

  useEffect(() => {
    refresh()
  }, [refresh])

  const saveProject = useCallback(
    async (name, files) => {
      if (!user) throw new Error('Tenés que iniciar sesión para guardar proyectos.')
      if (projects.length >= MAX_PROJECTS) {
        throw new Error(
          `Llegaste al máximo de ${MAX_PROJECTS} proyectos guardados. Borrá alguno para poder guardar uno nuevo.`
        )
      }
      const project = await projectsService.saveProject(user.id, name, files)
      await refresh()
      return project
    },
    [user, projects.length, refresh]
  )

  const removeProject = useCallback(
    async (projectId) => {
      if (!user) return
      await projectsService.deleteProject(user.id, projectId)
      await refresh()
    },
    [user, refresh]
  )

  const getProject = useCallback(
    (projectId) => {
      if (!user) return Promise.reject(new Error('Sin sesión.'))
      return projectsService.getProject(user.id, projectId)
    },
    [user]
  )

  const value = {
    projects,
    isLoading,
    maxProjects: MAX_PROJECTS,
    isFull: projects.length >= MAX_PROJECTS,
    refresh,
    saveProject,
    removeProject,
    getProject,
  }

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects debe usarse dentro de <ProjectsProvider>')
  return ctx
}