import { formatearTamano } from '../../utils/obras.js'

// Resumen de todo lo capturado antes de confirmar
function PasoVistaPrevia({ datos, autor, vistaPreviaUrl }) {
  return (
    <fieldset className="paso">
      <legend>3. Revisa tu información</legend>
      <p className="texto-suave">
        Si algo no es correcto, usa "Atrás" para corregirlo. No perderás lo que ya capturaste.
      </p>

      <div className="resumen">
        {vistaPreviaUrl && (
          <img className="resumen__imagen" src={vistaPreviaUrl} alt={`Vista previa de ${datos.titulo}`} />
        )}
        <dl className="resumen__datos">
          <dt>Título</dt>
          <dd>{datos.titulo || '—'}</dd>
          <dt>Categoría</dt>
          <dd>{datos.categoria || '—'}</dd>
          <dt>Descripción</dt>
          <dd>{datos.descripcion || 'Sin descripción'}</dd>
          <dt>Autor</dt>
          <dd>{autor}</dd>
          <dt>Archivo</dt>
          <dd>
            {datos.archivo
              ? `${datos.archivo.name} (${formatearTamano(datos.archivo.size)})`
              : '—'}
          </dd>
        </dl>
      </div>
    </fieldset>
  )
}

export default PasoVistaPrevia
