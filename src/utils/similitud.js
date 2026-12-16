// Código de colores del porcentaje de similitud (Práctica 6)
//   verde    < 40 %        similitud baja
//   amarillo 40 % a 70 %   similitud media
//   rojo     > 70 %        similitud alta -> se puede reportar como plagio
// El color nunca va solo: siempre lleva texto e ícono (se entiende en B/N y con daltonismo).
export const UMBRAL_MEDIA = 40
export const UMBRAL_ALTA = 70

export const NIVELES = {
  baja: { clase: 'baja', etiqueta: 'Similitud baja', icono: '✓', rango: 'menor a 40%' },
  media: { clase: 'media', etiqueta: 'Similitud media', icono: '!', rango: '40% a 70%' },
  alta: { clase: 'alta', etiqueta: 'Similitud alta', icono: '⚠', rango: 'mayor a 70%' },
}

export function nivelSimilitud(porcentaje) {
  if (porcentaje > UMBRAL_ALTA) return NIVELES.alta
  if (porcentaje >= UMBRAL_MEDIA) return NIVELES.media
  return NIVELES.baja
}
