import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Cargando from '../components/galeria/Cargando.jsx'
import TarjetaComparacion from '../components/similitud/TarjetaComparacion.jsx'
import MedidorSimilitud from '../components/similitud/MedidorSimilitud.jsx'
import { obtenerSimilares } from '../utils/obras.js'
import { NIVELES, nivelSimilitud, UMBRAL_ALTA } from '../utils/similitud.js'
import ErrorConexion from '../components/ErrorConexion.jsx'

// Comparador: la obra original lado a lado con cada una de sus 3 coincidencias
function ComparadorSimilitud() {
  const { folio } = useParams()
  const [datos, setDatos] = useState(undefined) // undefined = cargando, null = no existe
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    obtenerSimilares(folio)
      .then((d) => activo && setDatos(d))
      .catch(() => activo && setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
    return () => {
      activo = false
    }
  }, [folio])

  if (error) return <ErrorConexion tarjeta />
  if (datos === undefined) return <Cargando tarjetas={2} />
  if (datos === null) {
    return (
      <section className="tarjeta">
        <h2>Obra no encontrada</h2>
        <Link to="/galeria">Volver a la galería</Link>
      </section>
    )
  }

  const { obra, similares } = datos

  return (
    <section className="comparador" aria-labelledby="titulo-comparador">
      <div className="tarjeta tarjeta--ancha">
        <p className="detalle__migas">
          <Link to="/galeria">Galería</Link> / <Link to={`/obras/${obra.folio}`}>{obra.folio}</Link> /
          Similitud
        </p>
        <h2 id="titulo-comparador">Comparador de similitud</h2>
        <p>
          Posibles coincidencias de <strong>"{obra.titulo}"</strong> ({obra.folio}) con el resto de
          las obras registradas.
        </p>
        <p className="texto-suave">
          Simulación educativa: el porcentaje compara las palabras clave del título y la
          descripción, no el contenido del archivo.
        </p>
        <ul className="leyenda" aria-label="Código de colores">
          {Object.values(NIVELES).map((n) => (
            <li key={n.clase} className={`leyenda__item leyenda__item--${n.clase}`}>
              <span className="leyenda__muestra" aria-hidden="true">
                {n.icono}
              </span>
              {n.etiqueta}: {n.rango}
            </li>
          ))}
        </ul>
      </div>

      {similares.length === 0 && <p className="tarjeta">No hay otras obras con qué comparar.</p>}

      {similares.map((s, i) => (
        <article
          className={`tarjeta tarjeta--ancha comparacion comparacion--${nivelSimilitud(s.porcentaje).clase}`}
          key={s.obra.folio}
        >
          <h3 className="comparacion__titulo">
            Coincidencia {i + 1} de {similares.length}
          </h3>

          <div className="comparacion__lado-a-lado">
            <TarjetaComparacion obra={obra} rol="Obra original" />

            <div className="comparacion__resultado">
              <MedidorSimilitud porcentaje={s.porcentaje} />
              <p className="texto-suave">
                {s.palabrasComunes.length} de {s.totalPalabrasUnicas} palabras clave en común
              </p>
              {s.porcentaje > UMBRAL_ALTA && (
                <Link
                  className="boton boton--peligro"
                  to={`/casos/nuevo?obra=${obra.folio}&coincidencia=${s.obra.folio}&similitud=${s.porcentaje}`}
                >
                  Reportar como plagio
                </Link>
              )}
            </div>

            <TarjetaComparacion obra={s.obra} rol="Posible coincidencia" />
          </div>

          {s.palabrasComunes.length > 0 && (
            <p className="comparacion__palabras">
              <span className="texto-suave">Palabras en común: </span>
              {s.palabrasComunes.map((p) => (
                <span className="palabra" key={p}>
                  {p}
                </span>
              ))}
            </p>
          )}
        </article>
      ))}
    </section>
  )
}

export default ComparadorSimilitud
