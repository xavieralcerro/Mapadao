import { useState } from 'react'
import ForjaToolbar from '../components/Forja/ForjaToolbar'
import FileExplorer from '../components/Forja/FileExplorer'
import CodeEditorPane from '../components/Forja/CodeEditorPane'
import Terminal from '../components/Forja/Terminal'
import ScreenPanel from '../components/Forja/ScreenPanel'
import { buildFileTree } from '../utils/buildFileTree'
import { collectTreeFiles } from '../utils/collectTreeFiles'
import { useProjects } from '../context/ProjectsContext'
import './ForjaPage.css'

function ForjaPage() {
  const [tree, setTree] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [terminalLines, setTerminalLines] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const { saveProject } = useProjects()

  const handleFolderSelected = (fileList) => {
    setTree(buildFileTree(fileList))
    setSelectedFile(null)
  }

  const handleSelectFile = (node) => {
    const reader = new FileReader()
    reader.onload = () => {
      setSelectedFile({ path: node.path, content: reader.result, fileRef: node.fileRef })
    }
    reader.readAsText(node.fileRef)
  }

  const handleChangeContent = (content) => {
    setSelectedFile((prev) => (prev ? { ...prev, content } : prev))
  }

  const handleRunCommand = (command) => {
    // conectar aquí: mandar "command" al backend/motor de ejecución real.
    setTerminalLines((prev) => [
      ...prev,
      { type: 'input', text: command },
      { type: 'output', text: 'Esperando conexión con el entorno de ejecución…' },
    ])
  }

  const handleRun = () => {
    // conectar aquí: enviar el proyecto al motor de ejecución/compilación real.
    setIsRunning(true)
    setTerminalLines((prev) => [
      ...prev,
      { type: 'output', text: 'Ejecutando proyecto… (esperando conexión real)' },
    ])
    setTimeout(() => setIsRunning(false), 1200)
  }

  const handleSaveToForge = async () => {
    if (!tree) return
    const name = window.prompt('Nombre del proyecto:')
    if (!name) return

    setIsSaving(true)
    try {
      const fileNodes = collectTreeFiles(tree)

      // Lee el contenido de cada archivo del árbol como texto. Los archivos
      // binarios (.exe, imágenes, etc.) van a guardar contenido "basura" como
      // texto — si más adelante quieren excluirlos, se puede reusar
      // utils/fileClassifier.js para filtrar solo los de categoría "source".
      const filesData = await Promise.all(
        fileNodes.map(
          (node) =>
            new Promise((resolve) => {
              const reader = new FileReader()
              reader.onload = () => resolve({ path: node.path, content: reader.result })
              reader.onerror = () => resolve({ path: node.path, content: '' })
              reader.readAsText(node.fileRef)
            })
        )
      )

      await saveProject(name, filesData)
      window.alert('Proyecto guardado en "Tus Proyectos".')
    } catch (err) {
      window.alert(err.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="hf-forja-page">
      <ForjaToolbar
        onFolderSelected={handleFolderSelected}
        onRun={handleRun}
        isRunning={isRunning}
        onSaveProject={handleSaveToForge}
        isSaving={isSaving}
        hasProject={!!tree}
      />

      <div className="hf-forja-body">
        <aside className="hf-forja-explorer">
          <FileExplorer tree={tree} selectedPath={selectedFile?.path} onSelectFile={handleSelectFile} />
        </aside>

        <div className="hf-forja-center">
          <div className="hf-forja-editor-wrap">
            <CodeEditorPane selectedFile={selectedFile} onChangeContent={handleChangeContent} />
          </div>
          <div className="hf-forja-terminal-wrap">
            <Terminal lines={terminalLines} onRunCommand={handleRunCommand} />
          </div>
        </div>

        <aside className="hf-forja-screen">
          <ScreenPanel isRunning={isRunning} />
        </aside>
      </div>
    </div>
  )
}

export default ForjaPage