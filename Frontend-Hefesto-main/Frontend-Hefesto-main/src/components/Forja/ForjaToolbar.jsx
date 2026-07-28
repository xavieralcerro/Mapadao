import { useRef } from 'react'
import { PiFolderOpenFill, PiPlayFill, PiFloppyDiskFill } from 'react-icons/pi'
import './ForjaToolbar.css'

function ForjaToolbar({ onFolderSelected, onRun, isRunning, onSaveProject, isSaving, hasProject }) {
  const inputRef = useRef(null)

  const handleClick = () => inputRef.current?.click()

  const handleChange = (e) => {
    if (e.target.files?.length) {
      onFolderSelected(e.target.files)
    }
    e.target.value = ''
  }

  const setInputRef = (el) => {
    inputRef.current = el
    if (el) {
      el.setAttribute('webkitdirectory', '')
      el.setAttribute('directory', '')
    }
  }

  return (
    <div className="hf-forja-toolbar">
      <button className="hf-forja-btn hf-forja-btn-ghost" onClick={handleClick}>
        <PiFolderOpenFill />
        <span>Cargar carpeta</span>
      </button>

      <input ref={setInputRef} type="file" multiple hidden onChange={handleChange} />

      <button
        className="hf-forja-btn hf-forja-btn-ghost"
        onClick={onSaveProject}
        disabled={!hasProject || isSaving}
      >
        <PiFloppyDiskFill />
        <span>{isSaving ? 'Guardando…' : 'Guardar en la fragua'}</span>
      </button>

      <button className="hf-forja-btn hf-forja-btn-primary" onClick={onRun} disabled={isRunning}>
        <PiPlayFill />
        <span>{isRunning ? 'Ejecutando…' : 'Ejecutar'}</span>
      </button>
    </div>
  )
}

export default ForjaToolbar