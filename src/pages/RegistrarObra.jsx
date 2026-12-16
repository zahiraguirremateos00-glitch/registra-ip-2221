import { useEffect, useMemo, useReducer } from 'react'
import BarraProgreso from '../components/wizard/BarraProgreso.jsx'
import PasoArchivo from '../components/wizard/PasoArchivo.jsx'
import PasoMetadatos from '../components/wizard/PasoMetadatos.jsx'
import PasoVistaPrevia from '../components/wizard/PasoVistaPrevia.jsx'
import PasoConfirmacion from '../components/wizard/PasoConfirmacion.jsx'
import { PASOS, pendientesDelPaso, registrarObra } from '../utils/obras.js'
import { obtenerSesion } from '../utils/sesion.js'

// Un solo estado en el padre conserva los datos de los 4 pasos
const estadoInicial = {
  paso: 1,
  archivo: null,
  titulo: '',
  categoria: '',
  descripcion: '',
  enviando: false,
  error: '',
  obraRegistrada: null, // respuesta del servidor, incluye el folio
}

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'SIGUIENTE':
      // Doble candado: aunque el botón esté deshabilitado, no se avanza con un paso inválido
      if (pendientesDelPaso(estado.paso, estado).length > 0) return estado
      return { ...estado, paso: Math.min(estado.paso + 1, PASOS.length) }
    case 'ATRAS':
      return { ...estado, paso: Math.max(estado.paso - 1, 1), error: '' }
    case 'ARCHIVO':
      return { ...estado, archivo: accion.archivo }
    case 'CAMPO':
      return { ...estado, [accion.campo]: accion.valor }
    case 'ENVIANDO':
      return { ...estado, enviando: true, error: '' }
    case 'EXITO':
      return { ...estado, enviando: false, obraRegistrada: accion.obra }
    case 'ERROR':
      return { ...estado, enviando: false, error: accion.mensaje }
    case 'REINICIAR':
      return estadoInicial
    default:
      return estado
  }
}

function RegistrarObra() {
  const [estado, dispatch] = useReducer(reducer, estadoInicial)
  const autor = obtenerSesion()?.nombre ?? ''

  // Validación por paso: se revisa solo lo que pide el paso actual
  const pendientes = pendientesDelPaso(estado.paso, estado)
  const pasoValido = pendientes.length === 0
  const terminado = Boolean(estado.obraRegistrada)

  // URL temporal para mostrar la imagen elegida (se libera al cambiar de archivo)
  const vistaPreviaUrl = useMemo(
    () => (estado.archivo?.type.startsWith('image/') ? URL.createObjectURL(estado.archivo) : null),
    [estado.archivo],
  )
  useEffect(() => () => vistaPreviaUrl && URL.revokeObjectURL(vistaPreviaUrl), [vistaPreviaUrl])

  // Paso 4: se envían los datos y el archivo al backend
  const confirmar = async () => {
    dispatch({ tipo: 'ENVIANDO' })
    try {
      const obra = await registrarObra(estado, autor)
      dispatch({ tipo: 'EXITO', obra })
    } catch (err) {
      const mensaje =
        err instanceof TypeError
          ? 'No pudimos enviar tu obra. Revisa tu conexión a internet y vuelve a presionar "Confirmar registro": tus datos siguen guardados.'
          : err.message
      dispatch({ tipo: 'ERROR', mensaje })
    }
  }

  return (
    <section className="tarjeta tarjeta--ancha wizard" aria-labelledby="titulo-wizard">
      <h2 id="titulo-wizard">Registrar obra</h2>
      <BarraProgreso pasoActual={estado.paso} terminado={terminado} />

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
      {estado.paso === 4 && (
        <PasoConfirmacion
          datos={estado}
          enviando={estado.enviando}
          error={estado.error}
          obraRegistrada={estado.obraRegistrada}
          onConfirmar={confirmar}
          onOtra={() => dispatch({ tipo: 'REINICIAR' })}
        />
      )}

      {/* Lo que falta para avanzar; aria-live lo anuncia al cambiar */}
      <div id="requisitos-paso" className="requisitos" aria-live="polite">
        {!pasoValido && (
          <>
            <strong>Para continuar:</strong>
            <ul>
              {pendientes.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      {!terminado && (
        <div className="wizard__botones">
          <button
            type="button"
            className="boton boton--secundario"
            onClick={() => dispatch({ tipo: 'ATRAS' })}
            disabled={estado.paso === 1 || estado.enviando}
          >
            Atrás
          </button>
          {estado.paso < PASOS.length && (
            <button
              type="button"
              className="boton"
              onClick={() => dispatch({ tipo: 'SIGUIENTE' })}
              disabled={!pasoValido}
              aria-describedby={!pasoValido ? 'requisitos-paso' : undefined}
            >
              Siguiente
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default RegistrarObra
