import { useState } from 'react'
import { PiTerminalWindowFill } from 'react-icons/pi'
import './Terminal.css'

// La terminal acá es solo visual. Cuando el compañero que arma el motor de
// ejecución tenga su parte lista, cada comando debería mandarse a ese
// servicio (por ejemplo por WebSocket, para ver la salida en tiempo real)
// en vez de solo agregarse a esta lista local. Ver onRunCommand en ForjaPage.jsx.
function Terminal({ lines, onRunCommand }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    onRunCommand(input)
    setInput('')
  }

  return (
    <div className="hf-terminal">
      <div className="hf-terminal-header">
        <PiTerminalWindowFill />
        <span>Terminal</span>
      </div>

      <div className="hf-terminal-output">
        {lines.length === 0 && (
          <div className="hf-terminal-line hf-terminal-line-hint">
            Esperando conexión con el entorno de ejecución…
          </div>
        )}
        {lines.map((line, i) => (
          <div key={i} className={`hf-terminal-line hf-terminal-line-${line.type}`}>
            {line.type === 'input' ? `$ ${line.text}` : line.text}
          </div>
        ))}
      </div>

      <form className="hf-terminal-input-row" onSubmit={handleSubmit}>
        <span className="hf-terminal-prompt">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribí un comando…"
        />
      </form>
    </div>
  )
}

export default Terminal