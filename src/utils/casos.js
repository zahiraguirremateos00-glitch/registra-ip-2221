// Casos de posible plagio (Práctica 7)
import { API_URL } from './obras.js'
import { cabecerasSesion } from './sesion.js'

export const ESTADOS = ['Reportado', 'En revisión', 'Resuelto']

// Solo para mostrar una pista en la tarjeta; la validación real la hace el backend (400)
export const SIGUIENTE_ESTADO = {
  Reportado: 'En revisión',
  'En revisión': 'Resuelto',
  Resuelto: null,
}

// Error con el código HTTP, para distinguir 400 / 404 / 409 en la interfaz
export class ErrorApi extends Error {
  constructor(mensaje, status, cuerpo) {
    super(mensaje)
    this.status = status
    this.cuerpo = cuerpo
  }
}

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    // x-rol y x-correo: el backend decide con ellos si la acción está permitida (403 si no)
    headers: { 'Content-Type': 'application/json', ...cabecerasSesion(), ...opciones.headers },
  })
  const cuerpo = await respuesta.json()
  if (!respuesta.ok) {
    throw new ErrorApi(cuerpo.errores?.join(' ') ?? 'Error del servidor.', respuesta.status, cuerpo)
  }
  return cuerpo
}

export const obtenerCasos = () => pedir('/casos')

export const crearCaso = (folioObraOriginal, folioObraSospechosa, porcentajeSimilitud) =>
  pedir('/casos', {
    method: 'POST',
    body: JSON.stringify({ folioObraOriginal, folioObraSospechosa, porcentajeSimilitud }),
  })

export const cambiarEstado = (folio, estado) =>
  pedir(`/casos/${encodeURIComponent(folio)}/estado`, {
    method: 'PATCH',
    body: JSON.stringify({ estado }),
  })

// "3 min", "2 h 15 min", "4 días": cuánto lleva el caso en su estado actual
export function tiempoTranscurrido(desdeIso, ahora = Date.now()) {
  const minutos = Math.max(0, Math.floor((ahora - new Date(desdeIso)) / 60000))
  if (minutos < 1) return 'menos de 1 min'
  if (minutos < 60) return `${minutos} min`
  const horas = Math.floor(minutos / 60)
  if (horas < 24) return minutos % 60 ? `${horas} h ${minutos % 60} min` : `${horas} h`
  const dias = Math.floor(horas / 24)
  return dias === 1 ? '1 día' : `${dias} días`
}
