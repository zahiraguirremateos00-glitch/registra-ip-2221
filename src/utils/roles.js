// =====================================================================
// Roles y permisos en el frontend (Práctica 8)
//   Creador        ve y gestiona solo sus propias obras
//   Moderador      + revisa y resuelve casos de plagio de cualquier creador
//   Administrador  + gestiona usuarios
// En el frontend solo sirven para mostrar u ocultar opciones (comodidad).
// La protección real está en el backend (permisos.js), que responde 403.
// =====================================================================
export const ROLES = ['Creador', 'Moderador', 'Administrador']

export const PERMISOS = {
  verTodasLasObras: ['Moderador', 'Administrador'],
  moverCasos: ['Moderador', 'Administrador'],
  gestionarUsuarios: ['Administrador'],
}

export function puede(usuario, permiso) {
  return PERMISOS[permiso]?.includes(usuario?.rol) ?? false
}

// ¿La obra es del usuario conectado?
export function esPropia(obra, usuario) {
  return obra?.autor === usuario?.nombre
}
