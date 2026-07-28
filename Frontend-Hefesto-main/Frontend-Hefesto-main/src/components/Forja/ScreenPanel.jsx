import { PiMonitorFill } from 'react-icons/pi'
import './ScreenPanel.css'

/**
 * Panel donde se mostraría la interfaz gráfica del programa, si lo que se
 * ejecuta abre una ventana (por ejemplo una app con Tkinter, una ventana
 * de Java Swing, un juego, etc). Por ahora es solo un placeholder visual.
 *
 * // conectar aquí: cuando el motor de ejecución real tenga el streaming de
 * // pantalla listo (por ejemplo vía VNC, WebRTC, o capturando frames y
 * // mandándolos por WebSocket), este panel debería renderizar ese stream
 * // en vivo — un <video>, un <canvas>, o un <img> que se actualiza en loop —
 * // en vez del texto de placeholder de abajo.
 */
function ScreenPanel({ isRunning }) {
  return (
    <div className="hf-screen-panel">
      <div className="hf-screen-header">
        <PiMonitorFill />
        <span>Pantalla</span>
      </div>

      <div className="hf-screen-body">
        {isRunning ? (
          <p className="hf-screen-placeholder">Ejecutando… esperando salida gráfica.</p>
        ) : (
          <p className="hf-screen-placeholder">
            Acá se va a mostrar la interfaz gráfica del programa cuando se ejecute
            (si la necesita).
          </p>
        )}
      </div>
    </div>
  )
}

export default ScreenPanel