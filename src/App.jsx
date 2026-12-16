import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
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
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/registro" replace />} />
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
          <Route path="*" element={<Navigate to="/registro" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
