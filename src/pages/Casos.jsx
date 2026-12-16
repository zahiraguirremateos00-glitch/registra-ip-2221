import { useEffect, useMemo, useState } from 'react'
import Cargando from '../components/galeria/Cargando.jsx'
import TarjetaCaso from '../components/casos/TarjetaCaso.jsx'
import { ESTADOS, obtenerCasos } from '../utils/casos.js'
import { obtenerObras } from '../utils/obras.js'

const DESCRIPCION = {
  Reportado: 'Casos nuevos, pendientes de revisar.',
  'En revisión': 'Se están analizando las obras.',
  Resuelto: 'Casos con dictamen final.',
}

// Tablero de casos de plagio: una columna por estado
function Casos() {
  const [casos, setCasos] = useState(null)
  const [titulos, setTitulos] = useState({})
  const [error, setError] = useState('')
  const [ahora, setAhora] = useState(() => Date.now())

  useEffect(() => {
    let activo = true
    Promise.all([obtenerCasos(), obtenerObras()])
      .then(([c, obras]) => {
        if (!activo) return
        setCasos(c)
        setTitulos(Object.fromEntries(obras.map((o) => [o.folio, o.titulo])))
      })
      .catch(() => activo && setError('No se pudo conectar con el servidor (puerto 4000).'))
    return () => {
      activo = false
    }
  }, [])

  // Actualiza "cuánto tiempo lleva en su estado" cada 30 segundos
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])

  const porEstado = useMemo(
    () => Object.fromEntries(ESTADOS.map((e) => [e, (casos ?? []).filter((c) => c.estado === e)])),
    [casos],
  )

  return (
    <section className="casos" aria-labelledby="titulo-casos">
      <div className="galeria__encabezado">
        <h2 id="titulo-casos">Expedientes de casos de plagio</h2>
        <p className="texto-suave">Folios CASO-2221-###. Flujo: Reportado → En revisión → Resuelto.</p>
      </div>

      {error && <p className="errores">{error}</p>}
      {!error && casos === null && <Cargando tarjetas={3} />}

      {casos && (
        <div className="tablero">
          {ESTADOS.map((estado) => (
            <section
              key={estado}
              className={`columna columna--${estado === 'En revisión' ? 'revision' : estado.toLowerCase()}`}
              aria-labelledby={`col-${estado}`}
            >
              <header className="columna__encabezado">
                <h3 id={`col-${estado}`}>{estado}</h3>
                <span className="columna__cuenta">{porEstado[estado].length}</span>
              </header>
              <p className="columna__descripcion">{DESCRIPCION[estado]}</p>
              <ul className="columna__lista">
                {porEstado[estado].map((caso) => (
                  <li key={caso.folio} className="caso">
                    <TarjetaCaso caso={caso} titulos={titulos} ahora={ahora} />
                  </li>
                ))}
                {porEstado[estado].length === 0 && <li className="columna__vacia">Sin casos</li>}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  )
}

export default Casos
