import { Link } from 'react-router-dom'
import { SIGUIENTE_ESTADO, tiempoTranscurrido } from '../../utils/casos.js'
import { formatearFecha } from '../../utils/obras.js'
import { nivelSimilitud } from '../../utils/similitud.js'

// Tarjeta de un caso en el tablero
function TarjetaCaso({ caso, titulos, ahora }) {
  const nivel = nivelSimilitud(caso.porcentajeSimilitud)

  return (
    <div className="caso__contenido">
      <div className="caso__encabezado">
        <span className="caso__folio">{caso.folio}</span>
        <span className={`insignia insignia--${nivel.clase}`}>
          {nivel.icono} {caso.porcentajeSimilitud}%
        </span>
      </div>
      <dl className="caso__obras">
        <dt>Original</dt>
        <dd>
          <Link to={`/obras/${caso.folioObraOriginal}`}>{caso.folioObraOriginal}</Link>
          {titulos[caso.folioObraOriginal] && <span> · {titulos[caso.folioObraOriginal]}</span>}
        </dd>
        <dt>Sospechosa</dt>
        <dd>
          <Link to={`/obras/${caso.folioObraSospechosa}`}>{caso.folioObraSospechosa}</Link>
          {titulos[caso.folioObraSospechosa] && <span> · {titulos[caso.folioObraSospechosa]}</span>}
        </dd>
      </dl>
      <p className="caso__tiempo">
        <span aria-hidden="true">⏱</span> {tiempoTranscurrido(caso.fechaEstado, ahora)} en{' '}
        <strong>{caso.estado}</strong>
      </p>
      <p className="caso__fecha">Reportado el {formatearFecha(caso.fechaReporte)}</p>
      <p className="caso__siguiente">
        {SIGUIENTE_ESTADO[caso.estado]
          ? `Siguiente paso: ${SIGUIENTE_ESTADO[caso.estado]}`
          : 'Caso cerrado'}
      </p>
    </div>
  )
}

export default TarjetaCaso
