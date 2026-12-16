// Datos compartidos del registro de obras
// import.meta.env solo existe dentro de Vite; con ?. el módulo también se puede usar en Node
export const API_URL = import.meta.env?.VITE_API_URL ?? 'http://localhost:4000'

export const PREFIJO_FOLIO = 'OBRA-2221' // últimos 4 dígitos de la boleta 2026602221

export const CATEGORIAS = ['Diseño', 'Fotografía', 'Literatura', 'Audiovisual', 'Música', 'Otra']

export const PASOS = ['Archivo', 'Metadatos', 'Vista previa', 'Confirmación']

export const TITULO_MINIMO = 5
export const TAMANO_MAXIMO = 20 * 1024 * 1024 // 20 MB, igual que en el servidor

// Regresa la lista de requisitos que le faltan a un paso (vacía = paso válido)
export function pendientesDelPaso(paso, datos) {
  const pendientes = []
  if (paso === 1) {
    if (!datos.archivo) pendientes.push('Selecciona el archivo de tu obra.')
    else if (datos.archivo.size > TAMANO_MAXIMO) pendientes.push('El archivo supera los 20 MB.')
  }
  if (paso === 2) {
    if (datos.titulo.trim().length < TITULO_MINIMO) {
      pendientes.push(`El título debe tener mínimo ${TITULO_MINIMO} caracteres.`)
    }
    if (!datos.categoria) pendientes.push('Selecciona una categoría.')
  }
  return pendientes
}

// Envía la obra al backend (POST /obras) con FormData, incluyendo el archivo
export async function registrarObra(datos, autor) {
  const formData = new FormData()
  formData.append('archivo', datos.archivo)
  formData.append('folio', PREFIJO_FOLIO) // el servidor agrega el consecutivo -###
  formData.append('titulo', datos.titulo.trim())
  formData.append('categoria', datos.categoria)
  formData.append('descripcion', datos.descripcion.trim())
  formData.append('autor', autor)

  const respuesta = await fetch(`${API_URL}/obras`, { method: 'POST', body: formData })
  const cuerpo = await respuesta.json()
  if (!respuesta.ok) throw new Error(cuerpo.errores?.join(' ') ?? 'No se pudo registrar la obra.')
  return cuerpo
}

// GET /obras
export async function obtenerObras() {
  const respuesta = await fetch(`${API_URL}/obras`)
  if (!respuesta.ok) throw new Error('No se pudo obtener la lista de obras.')
  return respuesta.json()
}

// GET /obras/:folio
export async function obtenerObra(folio) {
  const respuesta = await fetch(`${API_URL}/obras/${encodeURIComponent(folio)}`)
  if (respuesta.status === 404) return null
  if (!respuesta.ok) throw new Error('No se pudo obtener la obra.')
  return respuesta.json()
}

// GET /obras/:folio/similares -> { obra, similares: [{ obra, porcentaje, palabrasComunes, totalPalabrasUnicas }] }
export async function obtenerSimilares(folio) {
  const respuesta = await fetch(`${API_URL}/obras/${encodeURIComponent(folio)}/similares`)
  if (respuesta.status === 404) return null
  if (!respuesta.ok) throw new Error('No se pudo comparar la obra.')
  return respuesta.json()
}

export function formatearFecha(iso) {
  return new Date(iso).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatearTamano(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
