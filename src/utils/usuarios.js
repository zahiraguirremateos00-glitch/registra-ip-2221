// Usuarios y roles (Práctica 8)
import { API_URL } from './obras.js'
import { cabecerasSesion } from './sesion.js'

// Usuarios de prueba (los mismos que crea el backend), uno por rol
export const USUARIOS_DE_PRUEBA = [
  { nombre: 'Zahir Aguirre Mateos', correo: 'zahir.aguirre.mateos.00@gmail.com', tipoCreador: 'Diseñador', rol: 'Creador' },
  { nombre: 'Zahir Aguirre Mateos (Moderador)', correo: 'moderador.zahir@registra-ip.test', tipoCreador: 'Diseñador', rol: 'Moderador' },
  { nombre: 'Administración REGISTRA-IP', correo: 'admin@registra-ip.test', tipoCreador: 'Escritor', rol: 'Administrador' },
]

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: { 'Content-Type': 'application/json', ...cabecerasSesion(), ...opciones.headers },
  })
  const cuerpo = await respuesta.json()
  if (!respuesta.ok) throw new Error(cuerpo.errores?.join(' ') ?? 'Error del servidor.')
  return cuerpo
}

// Inicia sesión (o registra al usuario como Creador) y regresa sus datos con el rol
export const iniciarSesion = ({ nombre, correo, tipoCreador }) =>
  pedir('/usuarios/sesion', { method: 'POST', body: JSON.stringify({ nombre, correo, tipoCreador }) })

export const obtenerUsuarios = () => pedir('/usuarios')

export const cambiarRol = (correo, rol) =>
  pedir(`/usuarios/${encodeURIComponent(correo)}/rol`, { method: 'PATCH', body: JSON.stringify({ rol }) })
