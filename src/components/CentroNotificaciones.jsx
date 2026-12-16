import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  INTERVALO_MS,
  marcarLeida,
  marcarTodasLeidas,
  obtenerNotificaciones,
} from '../utils/notificaciones.js'
import { tiempoTranscurrido } from '../utils/casos.js'
import ErrorConexion from './ErrorConexion.jsx'

const ICONO = { similitud: '⚠', caso: '📁' }

// Centro de notificaciones: se actualiza solo con una petición periódica
// (setInterval + fetch a GET /notificaciones cada 10 segundos).
// El ícono de campana muestra cuántas no se han leído.
function CentroNotificaciones() {
  const [notificaciones, setNotificaciones] = useState(null)
  const [error, setError] = useState('')
  const [actualizado, setActualizado] = useState(null)

  const cargar = useCallback(() => {
    obtenerNotificaciones()
      .then((lista) => {
        setNotificaciones(lista)
        setError('')
        setActualizado(new Date())
      })
      .catch(() => setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
  }, [])

  useEffect(() => {
    const primera = setTimeout(cargar, 0) // primera carga al montar
    const id = setInterval(cargar, INTERVALO_MS) // y luego cada 10 s
    return () => {
      clearTimeout(primera)
      clearInterval(id)
    }
  }, [cargar])

  const noLeidas = notificaciones?.filter((n) => !n.leida).length ?? 0

  // Se marca en pantalla de inmediato y luego se confirma con el servidor
  const leer = async (id) => {
    setNotificaciones((ns) => ns.map((n) => (n.id === id ? { ...n, leida: true } : n)))
    try {
      await marcarLeida(id)
    } catch (err) {
      setError(err.message)
      cargar()
    }
  }

  const leerTodas = async () => {
    setNotificaciones((ns) => ns.map((n) => ({ ...n, leida: true })))
    try {
      await marcarTodasLeidas()
    } catch (err) {
      setError(err.message)
      cargar()
    }
  }

  return (
    <section className="tarjeta tarjeta--ancha notificaciones" aria-labelledby="titulo-notificaciones">
      <div className="notificaciones__encabezado">
        <h2 id="titulo-notificaciones">
          <span className="campana" aria-hidden="true">
            🔔
            {noLeidas > 0 && <span className="campana__contador">{noLeidas}</span>}
          </span>
          Centro de notificaciones
          <span className="sr-only">, {noLeidas} sin leer</span>
        </h2>
        {noLeidas > 0 && (
          <button type="button" className="boton boton--secundario" onClick={leerTodas}>
            Marcar todas como leídas
          </button>
        )}
      </div>
      <p className="texto-suave notificaciones__actualizado" aria-live="polite">
        {noLeidas === 0 ? 'Todo leído' : `${noLeidas} sin leer`} · se actualiza cada{' '}
        {INTERVALO_MS / 1000} segundos
        {actualizado && ` · última consulta ${actualizado.toLocaleTimeString('es-MX')}`}
      </p>

      {error && <ErrorConexion mensaje={error} onReintentar={cargar} />}
      {notificaciones?.length === 0 && <p className="texto-suave">No tienes notificaciones.</p>}

      {notificaciones?.length > 0 && (
        <ul className="notificaciones__lista">
          {notificaciones.map((n) => (
            <li
              key={n.id}
              className={`notificacion notificacion--${n.tipo} ${n.leida ? 'notificacion--leida' : 'notificacion--nueva'}`}
            >
              <span className="notificacion__icono" aria-hidden="true">
                {ICONO[n.tipo] ?? '•'}
              </span>
              <div className="notificacion__cuerpo">
                <p className="notificacion__titulo">
                  {!n.leida && <span className="notificacion__punto">Nueva · </span>}
                  {n.titulo}
                </p>
                <p>{n.mensaje}</p>
                <p className="notificacion__meta">
                  hace {tiempoTranscurrido(n.fecha)} · <Link to={n.enlace}>Ver</Link>
                </p>
              </div>
              {n.leida ? (
                <span className="notificacion__estado">✓ Leída</span>
              ) : (
                <button type="button" className="boton boton--secundario" onClick={() => leer(n.id)}>
                  Marcar como leída
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CentroNotificaciones
