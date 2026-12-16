import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL, obtenerObras } from '../utils/obras.js'
import ErrorConexion from './ErrorConexion.jsx'
import Cargando from './galeria/Cargando.jsx'

// Obras registradas por el autor (consulta GET /obras del backend)
function ListaObras({ autor }) {
  const [obras, setObras] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    obtenerObras()
      .then((todas) => activo && setObras(todas.filter((o) => o.autor === autor)))
      .catch(() => activo && setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
    return () => {
      activo = false
    }
  }, [autor])

  return (
    <div className="tarjeta tarjeta--ancha">
      <div className="dashboard__saludo">
        <h2>Mis obras</h2>
        <Link className="boton" to="/registrar-obra">
          + Registrar obra
        </Link>
      </div>

      {error && <ErrorConexion />}
      {!error && obras === null && <Cargando tarjetas={0} />}
      {obras?.length === 0 && (
        <p className="texto-suave">Todavía no registras obras.</p>
      )}
      {obras?.length > 0 && (
        <ul className="obras">
          {obras.map((o) => (
            <li className="obra" key={o.folio}>
              <span>
                <Link className="obra__folio" to={`/obras/${o.folio}`}>
                  {o.folio}
                </Link>{' '}
                · {o.titulo}
              </span>
              <span className="texto-suave">
                {o.categoria} ·{' '}
                <a href={`${API_URL}${o.archivo.url}`} target="_blank" rel="noreferrer">
                  ver archivo
                </a>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ListaObras
