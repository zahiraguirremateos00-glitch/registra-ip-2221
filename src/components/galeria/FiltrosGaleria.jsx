import { CATEGORIAS } from '../../utils/obras.js'
import { ORDEN_ANTIGUAS, ORDEN_RECIENTES } from '../../utils/galeria.js'

// Barra de búsqueda, filtro por categoría y orden por fecha
function FiltrosGaleria({ filtros, onCambiar, onLimpiar, hayFiltros }) {
  return (
    <div className="filtros" role="search" aria-label="Buscar y filtrar obras">
      <div className="filtros__fila">
        <div className="campo filtros__busqueda">
          <label htmlFor="busqueda">Buscar por título o autor</label>
          <input
            id="busqueda"
            type="search"
            placeholder="Ej. retrato, Mariana…"
            value={filtros.texto}
            onChange={(e) => onCambiar('texto', e.target.value)}
          />
        </div>

        <div className="campo filtros__orden">
          <label htmlFor="orden">Ordenar por fecha de registro</label>
          <select id="orden" value={filtros.orden} onChange={(e) => onCambiar('orden', e.target.value)}>
            <option value={ORDEN_RECIENTES}>Más recientes primero</option>
            <option value={ORDEN_ANTIGUAS}>Más antiguas primero</option>
          </select>
        </div>
      </div>

      <fieldset className="filtros__categorias">
        <legend>Categoría</legend>
        <div className="chips">
          {['', ...CATEGORIAS].map((c) => (
            <button
              key={c || 'todas'}
              type="button"
              className="chip"
              aria-pressed={filtros.categoria === c}
              onClick={() => onCambiar('categoria', c)}
            >
              {c || 'Todas'}
            </button>
          ))}
        </div>
      </fieldset>

      {hayFiltros && (
        <button type="button" className="boton boton--secundario filtros__limpiar" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      )}
    </div>
  )
}

export default FiltrosGaleria
