// Datos compartidos del registro de obras
export const PREFIJO_FOLIO = 'OBRA-2221' // últimos 4 dígitos de la boleta 2026602221

export const CATEGORIAS = ['Diseño', 'Fotografía', 'Literatura', 'Audiovisual', 'Música', 'Otra']

export const PASOS = ['Archivo', 'Metadatos', 'Vista previa', 'Confirmación']

export function formatearTamano(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
