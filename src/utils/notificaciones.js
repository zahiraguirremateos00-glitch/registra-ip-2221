// Centro de notificaciones (Práctica 8)
import { API_URL } from './obras.js'
import { cabecerasSesion } from './sesion.js'

export const INTERVALO_MS = 10000 // actualización periódica: cada 10 segundos

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: { 'Content-Type': 'application/json', ...cabecerasSesion(), ...opciones.headers },
  })
  const cuerpo = await respuesta.json()
  if (!respuesta.ok) throw new Error(cuerpo.errores?.join(' ') ?? 'Error del servidor.')
  return cuerpo
}

// GET /notificaciones: las del usuario conectado (el backend lo identifica por x-correo)
export const obtenerNotificaciones = () => pedir('/notificaciones')

export const marcarLeida = (id) =>
  pedir(`/notificaciones/${encodeURIComponent(id)}/leida`, { method: 'PATCH' })

export const marcarTodasLeidas = () => pedir('/notificaciones/leidas', { method: 'PATCH' })
