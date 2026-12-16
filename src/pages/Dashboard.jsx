import { useNavigate } from 'react-router-dom'
import { obtenerSesion, cerrarSesion } from '../utils/sesion.js'
import ListaObras from '../components/ListaObras.jsx'
import CentroNotificaciones from '../components/CentroNotificaciones.jsx'

// Panel del usuario: saludo, notificaciones y sus obras.
// (La paleta del sistema se movió a /guia-estilo — Práctica 9, heurística 8.)
function Dashboard() {
  const navigate = useNavigate()
  const usuario = obtenerSesion()

  const salir = () => {
    cerrarSesion()
    navigate('/registro', { replace: true })
  }

  return (
    <section className="dashboard" aria-labelledby="titulo-dashboard">
      <div className="tarjeta tarjeta--ancha">
        <div className="dashboard__saludo">
          <div>
            <h2 id="titulo-dashboard">¡Hola, {usuario.nombre}!</h2>
            <p>
              Bienvenido a tu panel de REGISTRA-IP.{' '}
              <span className="etiqueta">{usuario.tipoCreador}</span>{' '}
              <span className={`rol rol--${usuario.rol.toLowerCase()}`}>{usuario.rol}</span>
            </p>
            <p className="texto-suave">{usuario.correo}</p>
          </div>
          <button type="button" className="boton boton--secundario" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <CentroNotificaciones />

      <ListaObras autor={usuario.nombre} />
    </section>
  )
}

export default Dashboard
