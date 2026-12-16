import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="layout">
      <header className="encabezado">
        <div className="encabezado__contenido">
          <div>
            <h1 className="marca">REGISTRA-IP</h1>
            <p className="marca__sub">Registro y verificación de autoría</p>
          </div>
          <nav className="nav" aria-label="Navegación principal">
            <NavLink to="/registro">Registro</NavLink>
            <NavLink to="/dashboard">Panel</NavLink>
            <NavLink to="/galeria">Galería</NavLink>
            <NavLink to="/casos" end>
              Casos
            </NavLink>
            <NavLink to="/registrar-obra">Registrar obra</NavLink>
          </nav>
        </div>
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
