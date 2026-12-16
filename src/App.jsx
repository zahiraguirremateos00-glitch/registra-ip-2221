import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { obtenerSesion } from './utils/sesion.js'
import Layout from './components/Layout.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import Registro from './pages/Registro.jsx'
import Dashboard from './pages/Dashboard.jsx'
import RegistrarObra from './pages/RegistrarObra.jsx'
import DetalleObra from './pages/DetalleObra.jsx'
import Galeria from './pages/Galeria.jsx'
import ComparadorSimilitud from './pages/ComparadorSimilitud.jsx'
import ReportarCaso from './pages/ReportarCaso.jsx'
import Casos from './pages/Casos.jsx'
import GestionarUsuarios from './pages/GestionarUsuarios.jsx'
import GuiaEstilo from './pages/GuiaEstilo.jsx'
import Ayuda from './pages/Ayuda.jsx'
import './App.css'

// Página de inicio: con sesión va al panel; sin sesión, a entrar o registrarse
function Inicio() {
  return <Navigate to={obtenerSesion() ? '/dashboard' : '/registro'} replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/registro" element={<Registro />} />
          <Route
            path="/dashboard"
            element={
              <RutaProtegida>
                <Dashboard />
              </RutaProtegida>
            }
          />
          <Route
            path="/registrar-obra"
            element={
              <RutaProtegida>
                <RegistrarObra />
              </RutaProtegida>
            }
          />
          <Route
            path="/obras/:folio"
            element={
              <RutaProtegida>
                <DetalleObra />
              </RutaProtegida>
            }
          />
          <Route
            path="/obras/:folio/similares"
            element={
              <RutaProtegida>
                <ComparadorSimilitud />
              </RutaProtegida>
            }
          />
          <Route
            path="/casos"
            element={
              <RutaProtegida>
                <Casos />
              </RutaProtegida>
            }
          />
          <Route
            path="/casos/nuevo"
            element={
              <RutaProtegida>
                <ReportarCaso />
              </RutaProtegida>
            }
          />
          <Route
            path="/galeria"
            element={
              <RutaProtegida>
                <Galeria />
              </RutaProtegida>
            }
          />
          <Route
            path="/usuarios"
            element={
              <RutaProtegida permiso="gestionarUsuarios">
                <GestionarUsuarios />
              </RutaProtegida>
            }
          />
          <Route path="/guia-estilo" element={<GuiaEstilo />} />
          <Route path="/ayuda" element={<Ayuda />} />
          <Route path="*" element={<Inicio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
