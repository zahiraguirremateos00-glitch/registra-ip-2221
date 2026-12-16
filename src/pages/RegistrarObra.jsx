import { useEffect, useMemo, useReducer } from 'react'
import BarraProgreso from '../components/wizard/BarraProgreso.jsx'
import PasoArchivo from '../components/wizard/PasoArchivo.jsx'
import PasoMetadatos from '../components/wizard/PasoMetadatos.jsx'
import PasoVistaPrevia from '../components/wizard/PasoVistaPrevia.jsx'
import PasoConfirmacion from '../components/wizard/PasoConfirmacion.jsx'
import { PASOS } from '../utils/obras.js'
import { obtenerSesion } from '../utils/sesion.js'

// Un solo estado en el padre conserva los datos de los 4 pasos
const estadoInicial = {
  paso: 1,
  archivo: null,
  titulo: '',
  categoria: '',
  descripcion: '',
}

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'SIGUIENTE':
      return { ...estado, paso: Math.min(estado.paso + 1, PASOS.length) }
    case 'ATRAS':
      return { ...estado, paso: Math.max(estado.paso - 1, 1) }
    case 'ARCHIVO':
      return { ...estado, archivo: accion.archivo }
    case 'CAMPO':
      return { ...estado, [accion.campo]: accion.valor }
    case 'REINICIAR':
      return estadoInicial
    default:
      return estado
  }
}

function RegistrarObra() {
  const [estado, dispatch] = useReducer(reducer, estadoInicial)
  const autor = obtenerSesion()?.nombre ?? ''

  // URL temporal para mostrar la imagen elegida (se libera al cambiar de archivo)
  const vistaPreviaUrl = useMemo(
    () => (estado.archivo?.type.startsWith('image/') ? URL.createObjectURL(estado.archivo) : null),
    [estado.archivo],
  )
  useEffect(() => () => vistaPreviaUrl && URL.revokeObjectURL(vistaPreviaUrl), [vistaPreviaUrl])

  return (
    <section className="tarjeta tarjeta--ancha wizard" aria-labelledby="titulo-wizard">
      <h2 id="titulo-wizard">Registrar obra</h2>
      <BarraProgreso pasoActual={estado.paso} />

      {estado.paso === 1 && (
        <PasoArchivo
          archivo={estado.archivo}
          vistaPreviaUrl={vistaPreviaUrl}
          onCambiar={(archivo) => dispatch({ tipo: 'ARCHIVO', archivo })}
        />
      )}
      {estado.paso === 2 && (
        <PasoMetadatos
          datos={estado}
          onCampo={(campo, valor) => dispatch({ tipo: 'CAMPO', campo, valor })}
        />
      )}
      {estado.paso === 3 && (
        <PasoVistaPrevia datos={estado} autor={autor} vistaPreviaUrl={vistaPreviaUrl} />
      )}
      {estado.paso === 4 && <PasoConfirmacion datos={estado} />}

      <div className="wizard__botones">
        <button
          type="button"
          className="boton boton--secundario"
          onClick={() => dispatch({ tipo: 'ATRAS' })}
          disabled={estado.paso === 1}
        >
          Atrás
        </button>
        {estado.paso < PASOS.length && (
          <button type="button" className="boton" onClick={() => dispatch({ tipo: 'SIGUIENTE' })}>
            Siguiente
          </button>
        )}
      </div>
    </section>
  )
}

export default RegistrarObra
