import { API_URL } from '../../utils/obras.js'
import { tipoDeArchivo } from '../../utils/galeria.js'

// Tarjeta de la galería: miniatura (si es imagen) o ícono según el tipo de archivo.
// Toda la tarjeta es clicable: el botón del título se extiende sobre ella (::after).
function TarjetaObra({ obra, onAbrir }) {
  const tipo = tipoDeArchivo(obra.archivo.tipo)
  const esImagen = obra.archivo.tipo.startsWith('image/')

  return (
    <article className="tarjeta-obra tarjeta-obra--clicable">
      <div className="tarjeta-obra__miniatura">
        {esImagen ? (
          <img src={`${API_URL}${obra.archivo.url}`} alt={`Miniatura de la obra ${obra.titulo}`} loading="lazy" />
        ) : (
          <span className="tarjeta-obra__icono" aria-hidden="true">
            {tipo.icono}
          </span>
        )}
        <span className="tarjeta-obra__tipo">{tipo.nombre}</span>
      </div>
      <div className="tarjeta-obra__cuerpo">
        <h3 className="tarjeta-obra__titulo">
          <button type="button" className="tarjeta-obra__abrir" onClick={() => onAbrir(obra)}>
            {obra.titulo}
          </button>
        </h3>
        <p className="tarjeta-obra__autor">{obra.autor}</p>
        <p className="tarjeta-obra__meta">
          <span className="etiqueta">{obra.categoria}</span>
          <span className="texto-suave">{obra.folio}</span>
        </p>
      </div>
    </article>
  )
}

export default TarjetaObra
