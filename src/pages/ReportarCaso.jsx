import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { obtenerObra } from '../utils/obras.js'
import { crearCaso } from '../utils/casos.js'
import { nivelSimilitud } from '../utils/similitud.js'

// Formulario de reporte de caso. Llega desde "Reportar como plagio" del comparador
// (Práctica 6) con los folios de ambas obras y el porcentaje precargados en la URL.
function ReportarCaso() {
  const [params] = useSearchParams()
  const folioOriginal = params.get('obra')
  const folioSospechosa = params.get('coincidencia')
  const porcentaje = Number(params.get('similitud'))

  const [obras, setObras] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [caso, setCaso] = useState(null)
  const [error, setError] = useState(null) // { mensaje, casoExistente }

  useEffect(() => {
    if (!folioOriginal || !folioSospechosa) return
    let activo = true
    Promise.all([obtenerObra(folioOriginal), obtenerObra(folioSospechosa)])
      .then(([a, b]) => activo && setObras({ original: a, sospechosa: b }))
      .catch(() => activo && setError({ mensaje: 'No pudimos cargar los datos de las obras. Revisa tu conexión a internet y recarga la página.' }))
    return () => {
      activo = false
    }
  }, [folioOriginal, folioSospechosa])

  const crear = async () => {
    setEnviando(true)
    setError(null)
    try {
      setCaso(await crearCaso(folioOriginal, folioSospechosa, porcentaje))
    } catch (err) {
      setError({ mensaje: err.message, casoExistente: err.cuerpo?.caso })
    } finally {
      setEnviando(false)
    }
  }

  if (!folioOriginal || !folioSospechosa) {
    return (
      <section className="tarjeta">
        <h2>Reportar caso de posible plagio</h2>
        <p>
          Para reportar un caso, abre el <Link to="/galeria">comparador de similitud</Link> de una
          obra y usa "Reportar como plagio".
        </p>
      </section>
    )
  }

  const nivel = nivelSimilitud(porcentaje)

  return (
    <section className="tarjeta tarjeta--ancha reporte" aria-labelledby="titulo-caso">
      <h2 id="titulo-caso">Reportar caso de posible plagio</h2>

      {caso ? (
        <div className="folio" role="status">
          <p>Caso creado con folio</p>
          <p className="folio__numero">{caso.folio}</p>
          <p>Estado inicial: {caso.estado}</p>
        </div>
      ) : (
        <p>Revisa los datos del caso. Se crearán con estado inicial <strong>Reportado</strong>.</p>
      )}

      <dl className="resumen__datos">
        <dt>Obra original</dt>
        <dd>
          <Link to={`/obras/${folioOriginal}`}>{folioOriginal}</Link>
          {obras?.original && ` · ${obras.original.titulo}`}
        </dd>
        <dt>Obra sospechosa</dt>
        <dd>
          <Link to={`/obras/${folioSospechosa}`}>{folioSospechosa}</Link>
          {obras?.sospechosa && ` · ${obras.sospechosa.titulo}`}
        </dd>
        <dt>Similitud</dt>
        <dd>
          <span className={`insignia insignia--${nivel.clase}`}>
            {nivel.icono} {porcentaje}% · {nivel.etiqueta}
          </span>
        </dd>
      </dl>

      <div aria-live="assertive">
        {error && (
          <p className="errores">
            {error.mensaje}{' '}
            {error.casoExistente && <Link to="/casos">Ver en el tablero de casos</Link>}
          </p>
        )}
      </div>

      <div className="wizard__botones">
        <Link className="boton boton--secundario" to={`/obras/${folioOriginal}/similares`}>
          Volver al comparador
        </Link>
        {caso ? (
          <Link className="boton" to="/casos">
            Ver tablero de casos
          </Link>
        ) : (
          <button type="button" className="boton boton--peligro" onClick={crear} disabled={enviando}>
            {enviando ? 'Creando caso…' : 'Crear caso de plagio'}
          </button>
        )}
      </div>
    </section>
  )
}

export default ReportarCaso
