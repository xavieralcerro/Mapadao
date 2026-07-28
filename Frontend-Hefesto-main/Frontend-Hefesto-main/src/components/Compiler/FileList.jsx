import { PiFileCodeFill, PiTerminalWindowFill, PiFileFill, PiTrashFill } from 'react-icons/pi'
import './FileList.css'

const ICONS = {
  source: PiFileCodeFill,
  executable: PiTerminalWindowFill,
  unknown: PiFileFill,
}

const CATEGORY_LABELS = {
  source: 'Código fuente',
  executable: 'Ejecutable / Script',
  unknown: 'Desconocido',
}

// Muestra los archivos subidos ya clasificados (ver utils/fileClassifier.js)
function FileList({ items, onRemove }) {
  if (items.length === 0) {
    return <p className="hf-filelist-empty">Todavía no subiste ningún archivo.</p>
  }

  return (
    <ul className="hf-filelist">
      {items.map(({ file, category, label }, i) => {
        const Icon = ICONS[category]
        return (
          <li key={`${file.name}-${i}`} className={`hf-filelist-item hf-filelist-${category}`}>
            <Icon className="hf-filelist-icon" />
            <div className="hf-filelist-info">
              <span className="hf-filelist-name">{file.name}</span>
              <span className="hf-filelist-meta">{CATEGORY_LABELS[category]} · {label}</span>
            </div>
            <button className="hf-filelist-remove" onClick={() => onRemove(i)} aria-label="Quitar archivo">
              <PiTrashFill />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default FileList