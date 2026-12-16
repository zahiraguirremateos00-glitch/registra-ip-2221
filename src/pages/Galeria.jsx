import { useEffect, useState } from 'react'
import Cargando from '../components/galeria/Cargando.jsx'
import TarjetaObra from '../components/galeria/TarjetaObra.jsx'
import { obtenerObras } from '../utils/obras.js'

// Galería de todas las obras registradas (GET /obras)
function Galeria() {
  const [obras, setObras] = useState(null) // null = cargando
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    obtenerObras()
      .then((datos) => activo && setObras(datos))
      .catch(() => activo && setError('No se pudo conectar con el servidor (puerto 4000).'))
    return () => {
      activo = false
    }
  }, [])

  return (
    <section className="galeria" aria-labelledby="titulo-galeria" aria-busy={obras === null && !error}>
      <div className="galeria__encabezado">
        <h2 id="titulo-galeria">Galería de obras</h2>
        <p className="texto-suave">Obras registradas en REGISTRA-IP con folio OBRA-2221-###.</p>
      </div>

      {error && <p className="errores">{error}</p>}
      {!error && obras === null && <Cargando />}
      {obras && (
        <ul className="galeria__grid">
          {obras.map((obra) => (
            <li key={obra.folio}>
              <TarjetaObra obra={obra} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Galeria
