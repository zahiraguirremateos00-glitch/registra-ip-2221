import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { INTERVALO_MS, obtenerNotificaciones } from '../utils/notificaciones.js'
import { tiempoTranscurrido } from '../utils/casos.js'

const ICONO = { similitud: '⚠', caso: '📁' }

// Centro de notificaciones: se actualiza solo con una petición periódica
// (setInterval + fetch a GET /notificaciones cada 10 segundos).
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
      .catch(() => setError('No se pudo conectar con el servidor (puerto 4000).'))
  }, [])

  useEffect(() => {
    const primera = setTimeout(cargar, 0) // primera carga al montar
    const id = setInterval(cargar, INTERVALO_MS) // y luego cada 10 s
    return () => {
      clearTimeout(primera)
      clearInterval(id)
    }
  }, [cargar])

  return (
    <section className="tarjeta tarjeta--ancha notificaciones" aria-labelledby="titulo-notificaciones">
      <div className="notificaciones__encabezado">
        <h2 id="titulo-notificaciones">
          <span aria-hidden="true">🔔</span> Centro de notificaciones
        </h2>
      </div>
      <p className="texto-suave notificaciones__actualizado">
        Se actualiza cada {INTERVALO_MS / 1000} segundos
        {actualizado && ` · última consulta ${actualizado.toLocaleTimeString('es-MX')}`}
      </p>

      {error && <p className="errores">{error}</p>}
      {notificaciones?.length === 0 && <p className="texto-suave">No tienes notificaciones.</p>}

      {notificaciones?.length > 0 && (
        <ul className="notificaciones__lista">
          {notificaciones.map((n) => (
            <li key={n.id} className={`notificacion notificacion--${n.tipo}`}>
              <span className="notificacion__icono" aria-hidden="true">
                {ICONO[n.tipo] ?? '•'}
              </span>
              <div className="notificacion__cuerpo">
                <p className="notificacion__titulo">{n.titulo}</p>
                <p>{n.mensaje}</p>
                <p className="notificacion__meta">
                  hace {tiempoTranscurrido(n.fecha)} · <Link to={n.enlace}>Ver</Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CentroNotificaciones
