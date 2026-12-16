import { API_URL, formatearFecha, formatearTamano } from '../utils/obras.js'
import { tipoDeArchivo } from '../utils/galeria.js'

// Todos los metadatos de una obra, con vista previa según el tipo de archivo
function DatosObra({ obra }) {
  const urlArchivo = `${API_URL}${obra.archivo.url}`
  const { tipo } = obra.archivo
  const { icono, nombre } = tipoDeArchivo(tipo)

  return (
    <div className="resumen">
      {tipo.startsWith('image/') && (
        <img className="resumen__imagen" src={urlArchivo} alt={obra.titulo} />
      )}
      {!tipo.startsWith('image/') && (
        <span className="resumen__icono" aria-hidden="true">
          {icono}
        </span>
      )}
      <dl className="resumen__datos">
        <dt>Folio</dt>
        <dd>{obra.folio}</dd>
        <dt>Autor</dt>
        <dd>{obra.autor}</dd>
        <dt>Categoría</dt>
        <dd>{obra.categoria}</dd>
        <dt>Fecha de registro</dt>
        <dd>{formatearFecha(obra.fechaRegistro)}</dd>
        <dt>Descripción</dt>
        <dd>{obra.descripcion || 'Sin descripción'}</dd>
        <dt>Archivo</dt>
        <dd>
          <a href={urlArchivo} target="_blank" rel="noreferrer">
            {obra.archivo.nombreOriginal}
          </a>{' '}
          ({nombre}, {formatearTamano(obra.archivo.tamano)})
          {tipo.startsWith('audio/') && <audio controls src={urlArchivo} className="resumen__audio" />}
        </dd>
      </dl>
    </div>
  )
}

export default DatosObra
