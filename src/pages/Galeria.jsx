import { useEffect, useMemo, useState } from 'react'
import Cargando from '../components/galeria/Cargando.jsx'
import FiltrosGaleria from '../components/galeria/FiltrosGaleria.jsx'
import ModalObra from '../components/galeria/ModalObra.jsx'
import TarjetaObra from '../components/galeria/TarjetaObra.jsx'
import { obtenerObras } from '../utils/obras.js'
import { filtrarObras, ORDEN_RECIENTES } from '../utils/galeria.js'
import { obtenerSesion } from '../utils/sesion.js'
import { puede } from '../utils/roles.js'
import ErrorConexion from '../components/ErrorConexion.jsx'

const FILTROS_INICIALES = { texto: '', categoria: '', orden: ORDEN_RECIENTES }

// Galería de todas las obras registradas (GET /obras)
function Galeria() {
  const [obras, setObras] = useState(null) // null = cargando
  const [error, setError] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [seleccionada, setSeleccionada] = useState(null) // obra abierta en el modal

  // Rol Creador: solo ve sus propias obras. Moderador y Administrador ven todas.
  const usuario = obtenerSesion()
  const verTodas = puede(usuario, 'verTodasLasObras')

  useEffect(() => {
    let activo = true
    obtenerObras()
      .then((datos) => activo && setObras(verTodas ? datos : datos.filter((o) => o.autor === usuario?.nombre)))
      .catch(() => activo && setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
    return () => {
      activo = false
    }
  }, [verTodas, usuario?.nombre])

  // Se recalcula al escribir, cambiar de categoría o de orden
  const visibles = useMemo(() => (obras ? filtrarObras(obras, filtros) : []), [obras, filtros])
  const hayFiltros = filtros.texto !== '' || filtros.categoria !== ''

  const cambiar = (campo, valor) => setFiltros((f) => ({ ...f, [campo]: valor }))
  const limpiar = () => setFiltros((f) => ({ ...FILTROS_INICIALES, orden: f.orden }))

  return (
    <section className="galeria" aria-labelledby="titulo-galeria" aria-busy={obras === null && !error}>
      <div className="galeria__encabezado">
        <h2 id="titulo-galeria">{verTodas ? 'Galería de obras' : 'Mis obras'}</h2>
        <p className="texto-suave">
          {verTodas
            ? `Todas las obras registradas en REGISTRA-IP (vista de ${usuario.rol}).`
            : 'Como Creador ves y gestionas solo tus propias obras.'}
        </p>
      </div>

      <FiltrosGaleria filtros={filtros} onCambiar={cambiar} onLimpiar={limpiar} hayFiltros={hayFiltros} />

      {error && <ErrorConexion />}
      {!error && obras === null && <Cargando />}

      {obras && (
        <>
          {/* ISO 9241-110 (autodescriptividad): el usuario siempre sabe cuántos
              resultados produjo su búsqueda; aria-live lo anuncia al cambiar */}
          <p className="galeria__conteo" aria-live="polite">
            Mostrando <strong>{visibles.length}</strong> de {obras.length} obras
          </p>

          {visibles.length > 0 ? (
            <ul className="galeria__grid">
              {visibles.map((obra) => (
                <li key={obra.folio}>
                  <TarjetaObra obra={obra} onAbrir={setSeleccionada} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="galeria__vacia">
              <p>No hay obras que coincidan con tu búsqueda.</p>
              <button type="button" className="boton" onClick={limpiar}>
                Limpiar filtros
              </button>
            </div>
          )}
        </>
      )}

      <ModalObra obra={seleccionada} onCerrar={() => setSeleccionada(null)} />
    </section>
  )
}

export default Galeria
