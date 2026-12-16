// Manejo de la sesión del usuario en localStorage
// Desde la Práctica 8 la sesión incluye el rol: { nombre, correo, tipoCreador, rol }
export const CLAVE_SESION = 'registraIpUsuario'

export function guardarSesion(usuario) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario))
}

// Devuelve el usuario guardado, o null si no existe o está dañado
export function obtenerSesion() {
  try {
    const usuario = JSON.parse(localStorage.getItem(CLAVE_SESION))
    if (!usuario?.nombre) return null
    return { ...usuario, rol: usuario.rol ?? 'Creador' } // sesiones viejas: Creador
  } catch {
    return null
  }
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION)
}

// Headers que identifican al usuario ante el backend (rol y correo)
export function cabecerasSesion() {
  const usuario = obtenerSesion()
  return usuario ? { 'x-rol': usuario.rol, 'x-correo': usuario.correo } : {}
}
