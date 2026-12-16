import { Link, Navigate } from 'react-router-dom'
import { obtenerSesion } from '../utils/sesion.js'
import { puede } from '../utils/roles.js'

// Si no hay sesión redirige al registro. Si se indica un permiso y el rol del
// usuario no lo tiene, muestra "acceso denegado" (equivalente a un 403 en la interfaz).
function RutaProtegida({ children, permiso }) {
  const usuario = obtenerSesion()
  if (!usuario) {
    return <Navigate to="/registro" replace />
  }
  if (permiso && !puede(usuario, permiso)) {
    return (
      <section className="tarjeta" role="alert">
        <h2>Acceso denegado</h2>
        <p>
          Tu rol (<strong>{usuario.rol}</strong>) no tiene permiso para ver esta sección.
        </p>
        <Link to="/dashboard">Volver al panel</Link>
      </section>
    )
  }
  return children
}

export default RutaProtegida
