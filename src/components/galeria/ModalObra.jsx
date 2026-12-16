import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import BotonCertificado from '../BotonCertificado.jsx'
import DatosObra from '../DatosObra.jsx'

// =====================================================================
// Vista de detalle en modal (<dialog> nativo).
// ISO 9241-110 · Controlabilidad: el usuario decide cuándo salir. Se cierra
// con el botón "Cerrar", con la tecla Esc o al hacer clic fuera del cuadro,
// y al cerrarse el foco regresa a la tarjeta que lo abrió, así el usuario no
// pierde su lugar en la galería ni los filtros que tenía aplicados.
// =====================================================================
function ModalObra({ obra, onCerrar }) {
  const dialogo = useRef(null)

  useEffect(() => {
    const d = dialogo.current
    if (obra && !d.open) d.showModal()
    if (!obra && d.open) d.close()
  }, [obra])

  // Clic en el fondo oscuro (fuera del contenido) = cerrar
  const clicFondo = (e) => {
    if (e.target === dialogo.current) dialogo.current.close()
  }

  return (
    <dialog
      ref={dialogo}
      className="modal"
      aria-labelledby="titulo-modal"
      onClose={onCerrar}
      onClick={clicFondo}
    >
      {obra && (
        <div className="modal__contenido">
          <div className="modal__encabezado">
            <div>
              <p className="obra__folio">{obra.folio}</p>
              <h2 id="titulo-modal">{obra.titulo}</h2>
            </div>
            <button
              type="button"
              className="boton boton--secundario modal__cerrar"
              onClick={() => dialogo.current.close()}
              aria-label="Cerrar detalle"
            >
              ✕
            </button>
          </div>

          <DatosObra obra={obra} />

          <div className="wizard__botones">
            <Link className="boton boton--secundario" to={`/obras/${obra.folio}`}>
              Abrir en página
            </Link>
            <Link className="boton boton--secundario" to={`/obras/${obra.folio}/similares`}>
              Comparar similitud
            </Link>
            <BotonCertificado obra={obra} />
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ModalObra
