// Utilidades de la galería de obras (Práctica 5)

// Ícono y nombre del tipo de archivo, para las obras que no son imagen
export function tipoDeArchivo(mime = '') {
  if (mime.startsWith('image/')) return { icono: '🖼️', nombre: 'Imagen' }
  if (mime === 'application/pdf') return { icono: '📄', nombre: 'PDF' }
  if (mime.startsWith('audio/')) return { icono: '🎵', nombre: 'Audio' }
  if (mime.startsWith('video/')) return { icono: '🎬', nombre: 'Video' }
  if (mime.startsWith('text/')) return { icono: '📝', nombre: 'Texto' }
  return { icono: '📦', nombre: 'Archivo' }
}
