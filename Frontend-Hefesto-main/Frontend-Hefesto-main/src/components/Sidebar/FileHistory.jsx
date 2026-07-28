import { PiFileCodeFill, PiTerminalWindowFill, PiFileFill, PiTrashFill } from 'react-icons/pi'
import { useCompiler } from '../../context/CompilerContext'
import './FileHistory.css'

const ICONS = {
  source: PiFileCodeFill,
  executable: PiTerminalWindowFill,
  unknown: PiFileFill,
}

function FileHistory() {
  const { files, selectedFile, selectFile, removeFile } = useCompiler()

  return (
    <div className="hf-file-history">
      <div className="hf-file-history-label">Historial de archivos</div>

      {files.length === 0 && (
        <p className="hf-file-history-empty">Sin archivos subidos.</p>
      )}

      <ul className="hf-file-history-list">
        {files.map((item) => {
          const Icon = ICONS[item.category]
          const isActive = selectedFile?.id === item.id
          return (
            <li
              key={item.id}
              className={'hf-file-history-item' + (isActive ? ' hf-file-history-active' : '')}
            >
              <button
                className="hf-file-history-btn"
                onClick={() => selectFile(item.id)}
                disabled={!item.isEditable}
                title={item.isEditable ? 'Abrir en el editor' : 'Este archivo no se puede editar como texto'}
              >
                <Icon className="hf-file-history-icon" />
                <span className="hf-file-history-name">{item.file.name}</span>
              </button>
              <button
                className="hf-file-history-remove"
                onClick={() => removeFile(item.id)}
                aria-label="Quitar archivo"
              >
                <PiTrashFill />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default FileHistory