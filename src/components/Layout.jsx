import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { obtenerSesion } from '../utils/sesion.js'
import { puede } from '../utils/roles.js'

function Layout() {
  useLocation() // vuelve a leer la sesión en cada cambio de página (login / logout)
  const usuario = obtenerSesion()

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
            {!usuario && <NavLink to="/registro">Registro</NavLink>}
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
          </nav>
        </div>
        {usuario && (
          <div className="encabezado__usuario">
            <span>{usuario.nombre}</span>
            <span className={`rol rol--${usuario.rol.toLowerCase()}`}>{usuario.rol}</span>
          </div>
        )}
      </header>

      <main className="contenido">
        <Outlet />
      </main>

      <footer className="pie">
        REGISTRA-IP · Diseño de Interfaces de Usuario · UPIICSA IPN
      </footer>
    </div>
  )
}

export default Layout
