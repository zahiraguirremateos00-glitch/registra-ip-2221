import { Navigate } from 'react-router-dom'
import { obtenerSesion } from '../utils/sesion.js'

// Si hay sesión muestra la ruta hija; si no, redirige al registro
function RutaProtegida({ children }) {
  if (!obtenerSesion()) {
    return <Navigate to="/registro" replace />
  }
  return children
}

export default RutaProtegida
