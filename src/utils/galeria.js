// Utilidades de la galería de obras (Práctica 5)

export const ORDEN_RECIENTES = 'recientes'
export const ORDEN_ANTIGUAS = 'antiguas'

// Minúsculas y sin acentos: "Diseño" y "diseno" coinciden al buscar
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

// Aplica búsqueda (título o autor), filtro de categoría y orden por fecha, en ese orden
export function filtrarObras(obras, { texto = '', categoria = '', orden = ORDEN_RECIENTES }) {
  const busqueda = normalizar(texto)
  return obras
    .filter(
      (o) =>
        !busqueda ||
        normalizar(o.titulo).includes(busqueda) ||
        normalizar(o.autor).includes(busqueda),
    )
    .filter((o) => !categoria || o.categoria === categoria)
    .toSorted((a, b) => {
      const diferencia = new Date(b.fechaRegistro) - new Date(a.fechaRegistro)
      return orden === ORDEN_RECIENTES ? diferencia : -diferencia
    })
}

// Ícono y nombre del tipo de archivo, para las obras que no son imagen
export function tipoDeArchivo(mime = '') {
  if (mime.startsWith('image/')) return { icono: '🖼️', nombre: 'Imagen' }
  if (mime === 'application/pdf') return { icono: '📄', nombre: 'PDF' }
  if (mime.startsWith('audio/')) return { icono: '🎵', nombre: 'Audio' }
  if (mime.startsWith('video/')) return { icono: '🎬', nombre: 'Video' }
  if (mime.startsWith('text/')) return { icono: '📝', nombre: 'Texto' }
  return { icono: '📦', nombre: 'Archivo' }
}
