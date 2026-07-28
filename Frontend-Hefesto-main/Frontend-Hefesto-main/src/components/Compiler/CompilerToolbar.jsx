import { useRef } from 'react'
import { PiUploadSimpleBold, PiPlayFill, PiStopFill, PiCaretDownBold, PiFloppyDiskFill } from 'react-icons/pi'
import './CompilerToolbar.css'

const LANGUAGES = ['C', 'C++', 'Python', 'Java', 'JavaScript', 'C#']

function CompilerToolbar({
  language,
  onLanguageChange,
  onFilesSelected,
  onCompile,
  onStop,
  isCompiling,
  onSaveProject,
  isSaving,
  hasFiles,
}) {
  const fileInputRef = useRef(null)

  const handleUploadClick = () => fileInputRef.current?.click()

  const handleFileChange = (e) => {
    if (e.target.files?.length) {
      onFilesSelected(e.target.files)
    }
    e.target.value = ''
  }

  return (
    <div className="hf-compiler-toolbar">
      <div className="hf-toolbar-select">
        <select value={language} onChange={(e) => onLanguageChange(e.target.value)}>
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
        <PiCaretDownBold className="hf-toolbar-select-caret" />
      </div>

      <button className="hf-toolbar-btn hf-toolbar-btn-ghost" onClick={handleUploadClick}>
        <PiUploadSimpleBold />
        <span>Cargar archivos</span>
      </button>
      <input ref={fileInputRef} type="file" multiple hidden onChange={handleFileChange} />

      <div className="hf-toolbar-actions">
        <button
          className="hf-toolbar-btn hf-toolbar-btn-ghost"
          onClick={onSaveProject}
          disabled={!hasFiles || isSaving}
        >
          <PiFloppyDiskFill />
          <span>{isSaving ? 'Guardando…' : 'Guardar en la fragua'}</span>
        </button>

        <button className="hf-toolbar-btn hf-toolbar-btn-primary" onClick={onCompile} disabled={isCompiling}>
          <PiPlayFill />
          <span>{isCompiling ? 'Compilando…' : 'Compilar'}</span>
        </button>

        <button className="hf-toolbar-btn hf-toolbar-btn-stop" onClick={onStop} disabled={!isCompiling}>
          <PiStopFill />
          <span>Detener</span>
        </button>
      </div>
    </div>
  )
}

export default CompilerToolbar