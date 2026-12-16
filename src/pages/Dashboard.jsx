import { obtenerSesion } from '../utils/sesion.js'
import ListaObras from '../components/ListaObras.jsx'
import CentroNotificaciones from '../components/CentroNotificaciones.jsx'

// Panel del usuario: saludo, notificaciones y sus obras.
// (La paleta del sistema se movió a /guia-estilo — Práctica 9, heurística 8.)
// Práctica 10 (consistencia): "Cerrar sesión" ya está en el encabezado de todas las
// páginas, así que se quitó el botón repetido de aquí.
function Dashboard() {
  const usuario = obtenerSesion()

  return (
    <section className="dashboard" aria-labelledby="titulo-dashboard">
      <div className="tarjeta tarjeta--ancha">
        <h2 id="titulo-dashboard">¡Hola, {usuario.nombre}!</h2>
        <p>
          Bienvenido a tu panel de REGISTRA-IP.{' '}
          <span className="etiqueta">{usuario.tipoCreador}</span>{' '}
          <span className={`rol rol--${usuario.rol.toLowerCase()}`}>{usuario.rol}</span>
        </p>
        <p className="texto-suave">{usuario.correo}</p>
      </div>

      <CentroNotificaciones />

      <ListaObras autor={usuario.nombre} />
    </section>
  )
}

export default Dashboard
