import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { cerrarSesion, obtenerSesion } from '../utils/sesion.js'
import { puede } from '../utils/roles.js'

function Layout() {
  useLocation() // vuelve a leer la sesión en cada cambio de página (login / logout)
  const navigate = useNavigate()
  const usuario = obtenerSesion()

  // Práctica 9 · Heurística 3 (control y libertad): antes solo se podía cerrar sesión
  // desde el Panel; ahora la salida está siempre visible en el encabezado.
  const salir = () => {
    cerrarSesion()
    navigate('/registro', { replace: true })
  }

  return (
    <div className="layout">
      <header className="encabezado">
        <div className="encabezado__contenido">
          <div>
            <h1 className="marca">REGISTRA-IP</h1>
            <p className="marca__sub">Registro y verificación de autoría</p>
          </div>
          {/* El menú muestra solo las opciones que permite el rol del usuario conectado */}
          <nav className="nav" aria-label="Navegación principal">
            {!usuario && <NavLink to="/registro">Entrar</NavLink>}
            {usuario && (
              <>
                <NavLink to="/dashboard">Panel</NavLink>
                <NavLink to="/galeria">{puede(usuario, 'verTodasLasObras') ? 'Galería' : 'Mis obras'}</NavLink>
                <NavLink to="/casos" end>
                  Casos
                </NavLink>
                <NavLink to="/registrar-obra">Registrar obra</NavLink>
                {puede(usuario, 'gestionarUsuarios') && <NavLink to="/usuarios">Gestionar usuarios</NavLink>}
              </>
            )}
            <NavLink to="/ayuda">Ayuda</NavLink>
          </nav>
        </div>
        {usuario && (
          <div className="encabezado__usuario">
            <span>{usuario.nombre}</span>
            <span className={`rol rol--${usuario.rol.toLowerCase()}`}>{usuario.rol}</span>
            <button type="button" className="encabezado__salir" onClick={salir}>
              Cerrar sesión
            </button>
          </div>
        )}
      </header>

      <main className="contenido">
        <Outlet />
      </main>

      <footer className="pie">
        REGISTRA-IP · Diseño de Interfaces de Usuario · UPIICSA IPN ·{' '}
        <NavLink to="/guia-estilo">Guía de estilo</NavLink>
      </footer>
    </div>
  )
}

export default Layout
