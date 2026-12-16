// Manejo de la sesión del creador en localStorage
export const CLAVE_SESION = 'registraIpUsuario'

export function guardarSesion(usuario) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario))
}

// Devuelve el usuario guardado, o null si no existe o está dañado
export function obtenerSesion() {
  try {
    const usuario = JSON.parse(localStorage.getItem(CLAVE_SESION))
    return usuario && usuario.nombre ? usuario : null
  } catch {
    return null
  }
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION)
}
