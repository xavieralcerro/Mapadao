// ---------------------------------------------------------------------------
// Centraliza la comunicación con el backend de proyectos guardados.
// Todavía NO hay conexión real. Cuando el backend esté listo, reemplazar
// el contenido de cada función por el fetch/axios correspondiente.
// ---------------------------------------------------------------------------

const MOCK_KEY = 'hf-projects-mock'

function readMockStore() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_KEY)) || {}
  } catch {
    return {}
  }
}

function writeMockStore(store) {
  localStorage.setItem(MOCK_KEY, JSON.stringify(store))
}

/**
 * Lista los proyectos guardados del usuario logueado.
 *
 * // conectar a api
 * // GET /api/projects   (requiere el token de auth en el header, para saber
 * //   de qué usuario traer los proyectos — el backend NO debería aceptar
 * //   un userId por parámetro, sino sacarlo del token para evitar que un
 * //   usuario vea proyectos de otro)
 * // response esperada: [{ id, name, updatedAt, fileCount }]
 */
export async function listProjects(userId) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  const store = readMockStore()
  return store[userId] || []
}

/**
 * Guarda (o actualiza) un proyecto completo, incluyendo el contenido de
 * cada archivo — así se puede reabrir desde cualquier computadora sin
 * tener que volver a seleccionar la carpeta local.
 *
 * // conectar a api
 * // POST /api/projects
 * // body: {
 * //   name: string,
 * //   files: [{ path: string, content: string }]   // contenido en texto plano
 * // }
 * // response esperada: { id, name, updatedAt, fileCount }
 * //
 * // Ojo: si los proyectos pueden tener archivos grandes o binarios (.exe),
 * // conviene charlarlo con el compañero de la API — probablemente convenga
 * // subir esos archivos aparte (multipart) en vez de meterlos en JSON.
 */
export async function saveProject(userId, name, files) {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const store = readMockStore()
  const userProjects = store[userId] || []

  const project = {
    id: 'proj-' + Date.now(),
    name,
    updatedAt: new Date().toISOString(),
    fileCount: files.length,
    files, // en el mock lo guardamos completo; la API real lo devolvería aparte, ver getProject()
  }

  store[userId] = [project, ...userProjects]
  writeMockStore(store)
  return project
}

/**
 * Trae un proyecto completo (con el contenido de los archivos) para reabrirlo.
 *
 * // conectar a api
 * // GET /api/projects/:id
 * // response esperada: { id, name, updatedAt, files: [{ path, content }] }
 */
export async function getProject(userId, projectId) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  const store = readMockStore()
  const userProjects = store[userId] || []
  const project = userProjects.find((p) => p.id === projectId)
  if (!project) throw new Error('Proyecto no encontrado.')
  return project
}

/**
 * Borra un proyecto guardado.
 *
 * // conectar a api
 * // DELETE /api/projects/:id
 */
export async function deleteProject(userId, projectId) {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const store = readMockStore()
  const userProjects = store[userId] || []
  store[userId] = userProjects.filter((p) => p.id !== projectId)
  writeMockStore(store)
  return true
}