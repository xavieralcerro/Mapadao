// ---------------------------------------------------------------------------
// Centraliza la comunicación con el backend de compilación.
// Todavía NO hay conexión real. Cuando el backend esté listo, reemplazar
// el contenido de compileFiles() por el fetch/axios correspondiente,
// pasándole el mismo "signal" a fetch(url, { signal }) para que el botón
// "Detener" siga funcionando igual.
// ---------------------------------------------------------------------------

/**
 * Envía los archivos subidos al backend para compilarlos/ejecutarlos.
 *
 * // conectar a api
 * // POST /api/compile
 * // Middleware: recibir como multipart/form-data (uno o varios archivos +
 * //   campo "language"), guardarlos temporalmente, correr el compilador
 * //   correspondiente dentro de un sandbox/contenedor aislado, y borrar
 * //   los archivos temporales al terminar. Si el cliente cancela (aborta
 * //   la conexión), el backend debería matar el proceso de compilación
 * //   en curso para no dejarlo corriendo de más.
 * //
 * // body esperado: {
 * //   language: string,
 * //   files: [{ name: string, content: string }]
 * // }
 * //
 * // response esperada: {
 * //   success: boolean,
 * //   stdout: string,
 * //   stderr: string,
 * //   exitCode: number,
 * //   durationMs: number
 * // }
 *
 * @param {string} language
 * @param {Array} filesWithClassification
 * @param {AbortSignal} [signal] - para poder cancelar desde el botón "Detener"
 */
export async function compileFiles(language, filesWithClassification, signal) {
  // MOCK temporal para poder probar la UI sin backend. Borrar al conectar la API real.
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      resolve({
        success: true,
        stdout: `[MOCK] Se recibieron ${filesWithClassification.length} archivo(s) para compilar en ${language}.\nConectar la API real para ver el resultado de verdad.`,
        stderr: '',
        exitCode: 0,
        durationMs: 900,
      })
    }, 900)

    if (signal) {
      signal.addEventListener('abort', () => {
        clearTimeout(timeout)
        const err = new Error('Compilación cancelada por el usuario')
        err.name = 'AbortError'
        reject(err)
      })
    }
  })
}