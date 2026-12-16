// Datos compartidos del registro de obras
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

export function formatearTamano(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
