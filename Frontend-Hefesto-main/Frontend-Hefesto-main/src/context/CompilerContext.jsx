import { createContext, useContext, useState, useCallback } from 'react'
import { classifyFiles } from '../utils/fileClassifier'

const CompilerContext = createContext(null)

let nextId = 1

// Estado compartido entre el Sidebar (historial de archivos) y la página
// del compilador (editor + consola). Solo los archivos de "código fuente"
// se pueden abrir y editar como texto; los .exe/.bin no.
export function CompilerProvider({ children }) {
  const [files, setFiles] = useState([]) // [{id, file, category, label, extension, content, isEditable}]
  const [selectedId, setSelectedId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const addFiles = useCallback((fileList) => {
    const classified = classifyFiles(fileList)

    classified.forEach((item) => {
      const id = nextId++
      const isEditable = item.category === 'source'
      const base = { id, ...item, content: '', isEditable }

      setFiles((prev) => [...prev, base])

      if (isEditable) {
        const reader = new FileReader()
        reader.onload = () => {
          setFiles((prev) =>
            prev.map((f) => (f.id === id ? { ...f, content: reader.result } : f))
          )
        }
        reader.readAsText(item.file)
      }
    })
  }, [])

  const removeFile = useCallback((id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
    setSelectedId((prev) => (prev === id ? null : prev))
  }, [])

  const selectFile = useCallback((id) => setSelectedId(id), [])

  const updateFileContent = useCallback((id, content) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, content } : f)))
  }, [])

  const selectedFile = files.find((f) => f.id === selectedId) || null

  const value = {
    files,
    selectedFile,
    addFiles,
    removeFile,
    selectFile,
    updateFileContent,
    searchQuery,
    setSearchQuery,
  }

  return <CompilerContext.Provider value={value}>{children}</CompilerContext.Provider>
}

// Hook para usar el contexto desde cualquier componente hijo de MainLayout
export function useCompiler() {
  const ctx = useContext(CompilerContext)
  if (!ctx) throw new Error('useCompiler debe usarse dentro de <CompilerProvider>')
  return ctx
}