import { Link } from 'react-router-dom'
import { API_URL, formatearFecha } from '../../utils/obras.js'
import { tipoDeArchivo } from '../../utils/galeria.js'

// Tarjeta con los metadatos de una obra, para ponerla lado a lado con otra
function TarjetaComparacion({ obra, rol }) {
  const esImagen = obra.archivo.tipo.startsWith('image/')
  const tipo = tipoDeArchivo(obra.archivo.tipo)

  return (
    <article className="comparacion__tarjeta" aria-label={`${rol}: ${obra.titulo}`}>
      <p className="comparacion__rol">{rol}</p>
      <div className="comparacion__miniatura">
        {esImagen ? (
          <img src={`${API_URL}${obra.archivo.url}`} alt={`Imagen de la obra ${obra.titulo}`} />
        ) : (
          <span aria-hidden="true">{tipo.icono}</span>
        )}
      </div>
      <h3>
        <Link to={`/obras/${obra.folio}`}>{obra.titulo}</Link>
      </h3>
      <dl className="comparacion__datos">
        <dt>Folio</dt>
        <dd>{obra.folio}</dd>
        <dt>Autor</dt>
        <dd>{obra.autor}</dd>
        <dt>Categoría</dt>
        <dd>{obra.categoria}</dd>
        <dt>Registro</dt>
        <dd>{formatearFecha(obra.fechaRegistro)}</dd>
        <dt>Descripción</dt>
        <dd>{obra.descripcion || 'Sin descripción'}</dd>
      </dl>
    </article>
  )
}

export default TarjetaComparacion
