// ---------------------------------------------------------------------------
// Centraliza la comunicación con el backend de autenticación.
// Todavía NO hay conexión real. Cuando el backend esté listo, reemplazar
// el contenido de cada función por el fetch/axios correspondiente.
// ---------------------------------------------------------------------------

/**
 * Inicia sesión con usuario y contraseña.
 *
 * // conectar a api
 * // POST /api/auth/login
 * // body: { username: string, password: string }
 * // response esperada: {
 * //   token: string,           // JWT u otro token de sesión
 * //   user: { id: string, username: string, displayName: string }
 * // }
 * // Si las credenciales son inválidas, el backend debería responder 401
 * // con { message: string } para mostrarlo como error en el formulario.
 */
export async function login(username, password) {
  // MOCK temporal: acepta cualquier usuario/contraseña no vacíos.
  // Borrar este bloque cuando se conecte la API real.
  await new Promise((resolve) => setTimeout(resolve, 600))

  if (!username.trim() || !password.trim()) {
    throw new Error('Usuario y contraseña son obligatorios.')
  }

  return {
    token: 'mock-token-' + Date.now(),
    user: { id: 'user-' + username.toLowerCase().trim(), username, displayName: username },
  }
}

/**
 * Registra un usuario nuevo.
 *
 * // conectar a api
 * // POST /api/auth/register
 * // body: { username: string, password: string, displayName?: string }
 * // response esperada: igual que login() -> { token, user }
 * // El backend debería validar que el username no exista todavía.
 */
export async function register(username, password) {
  await new Promise((resolve) => setTimeout(resolve, 600))

  if (!username.trim() || !password.trim()) {
    throw new Error('Usuario y contraseña son obligatorios.')
  }

  return {
    token: 'mock-token-' + Date.now(),
    user: { id: 'user-' + username.toLowerCase().trim(), username, displayName: username },
  }
}

/**
 * Cierra sesión.
 *
 * // conectar a api
 * // POST /api/auth/logout (opcional, según cómo manejen sesiones)
 * // Si usan JWT sin estado en el servidor, puede que ni haga falta un
 * // endpoint — alcanzaría con borrar el token del lado del cliente.
 */
export async function logout() {
  return true
}