import { useEffect, useMemo, useState } from 'react'
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd'
import Cargando from '../components/galeria/Cargando.jsx'
import TarjetaCaso from '../components/casos/TarjetaCaso.jsx'
import { cambiarEstado, ESTADOS, obtenerCasos, SIGUIENTE_ESTADO } from '../utils/casos.js'
import { obtenerObras } from '../utils/obras.js'
import { obtenerSesion } from '../utils/sesion.js'
import { puede } from '../utils/roles.js'
import ErrorConexion from '../components/ErrorConexion.jsx'

const DESCRIPCION = {
  Reportado: 'Casos nuevos, pendientes de revisar.',
  'En revisión': 'Se están analizando las obras.',
  Resuelto: 'Casos con dictamen final.',
}

const claseColumna = (estado) => (estado === 'En revisión' ? 'revision' : estado.toLowerCase())

// Tablero de casos de plagio: una columna por estado, tarjetas arrastrables
function Casos() {
  const [casos, setCasos] = useState(null)
  const [titulos, setTitulos] = useState({})
  const [error, setError] = useState('')
  const [aviso, setAviso] = useState(null) // { tipo: 'ok' | 'error', texto }
  const [ahora, setAhora] = useState(() => Date.now())

  // Práctica 8: solo Moderador y Administrador mueven casos; el Creador ve el tablero en solo lectura.
  // (Esto es solo la interfaz: el backend también lo valida y responde 403.)
  const usuario = obtenerSesion()
  const puedeMover = puede(usuario, 'moverCasos')

  useEffect(() => {
    let activo = true
    Promise.all([obtenerCasos(), obtenerObras()])
      .then(([c, obras]) => {
        if (!activo) return
        setCasos(c)
        setTitulos(Object.fromEntries(obras.map((o) => [o.folio, o.titulo])))
      })
      .catch(() => activo && setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
    return () => {
      activo = false
    }
  }, [])

  // Actualiza "cuánto tiempo lleva en su estado" cada 30 segundos
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])

  const porEstado = useMemo(
    () => Object.fromEntries(ESTADOS.map((e) => [e, (casos ?? []).filter((c) => c.estado === e)])),
    [casos],
  )

  // Práctica 9 · Heurística 5 (prevención de errores): mientras se arrastra un caso,
  // solo se puede soltar en su columna actual o en el siguiente estado válido; las demás
  // columnas se bloquean y lo dicen. Antes se permitía soltar y después aparecía el error.
  const [origen, setOrigen] = useState(null) // estado del caso que se está arrastrando
  const permitido = (estado) => !origen || estado === origen || estado === SIGUIENTE_ESTADO[origen]

  const alEmpezar = ({ source }) => setOrigen(source.droppableId)

  // Al soltar una tarjeta en otra columna: se mueve de inmediato y se envía el PATCH.
  // Si el servidor rechaza el cambio, la tarjeta regresa a su columna original.
  const alSoltar = async ({ draggableId: folio, source, destination }) => {
    setOrigen(null)
    if (!destination || destination.droppableId === source.droppableId) return
    const nuevoEstado = destination.droppableId
    const anterior = casos.find((c) => c.folio === folio)

    setCasos((cs) =>
      cs.map((c) =>
        c.folio === folio ? { ...c, estado: nuevoEstado, fechaEstado: new Date().toISOString() } : c,
      ),
    )
    try {
      const actualizado = await cambiarEstado(folio, nuevoEstado)
      setCasos((cs) => cs.map((c) => (c.folio === folio ? actualizado : c)))
      setAviso({ tipo: 'ok', texto: `${folio} pasó a "${nuevoEstado}".` })
    } catch (err) {
      setCasos((cs) => cs.map((c) => (c.folio === folio ? anterior : c)))
      setAviso({ tipo: 'error', texto: `${folio}: ${err.message}` })
    }
  }

  return (
    <section className="casos" aria-labelledby="titulo-casos">
      <div className="galeria__encabezado">
        <h2 id="titulo-casos">Expedientes de casos de plagio</h2>
        <p className="texto-suave">
          Folios CASO-2221-###. Flujo: Reportado → En revisión → Resuelto. Arrastra una tarjeta
          a otra columna para cambiar su estado (con teclado: espacio para tomarla, flechas para
          moverla y espacio para soltarla).
        </p>
      </div>

      {!puedeMover && (
        <p className="solo-lectura" role="note">
          <span aria-hidden="true">🔒</span> Modo solo lectura: tu rol es <strong>{usuario?.rol}</strong>. Solo
          un Moderador o un Administrador puede mover casos entre columnas.
        </p>
      )}

      <div aria-live="polite">
        {aviso && (
          <p className={aviso.tipo === 'error' ? 'errores' : 'aviso-ok'}>{aviso.texto}</p>
        )}
      </div>

      {error && <ErrorConexion />}
      {!error && casos === null && <Cargando tarjetas={3} />}

      {casos && (
        <DragDropContext onDragStart={alEmpezar} onDragEnd={alSoltar}>
          <div className="tablero">
            {ESTADOS.map((estado) => (
              <section
                key={estado}
                className={`columna columna--${claseColumna(estado)} ${
                  origen && !permitido(estado) ? 'columna--bloqueada' : ''
                } ${origen && estado === SIGUIENTE_ESTADO[origen] ? 'columna--destino' : ''}`}
                aria-labelledby={`col-${claseColumna(estado)}`}
              >
                <header className="columna__encabezado">
                  <h3 id={`col-${claseColumna(estado)}`}>{estado}</h3>
                  <span className="columna__cuenta">{porEstado[estado].length}</span>
                </header>
                <p className="columna__descripcion">{DESCRIPCION[estado]}</p>
                {origen && !permitido(estado) && (
                  <p className="columna__aviso" aria-live="polite">
                    <span aria-hidden="true">⛔</span> No permitido desde "{origen}"
                  </p>
                )}
                {origen && estado === SIGUIENTE_ESTADO[origen] && (
                  <p className="columna__aviso columna__aviso--ok" aria-live="polite">
                    <span aria-hidden="true">✓</span> Suelta aquí: siguiente paso
                  </p>
                )}

                <Droppable droppableId={estado} isDropDisabled={!permitido(estado)}>
                  {(drop, estadoDrop) => (
                    <ul
                      ref={drop.innerRef}
                      {...drop.droppableProps}
                      className={`columna__lista ${estadoDrop.isDraggingOver ? 'columna__lista--encima' : ''}`}
                    >
                      {porEstado[estado].map((caso, i) => (
                        <Draggable
                          key={caso.folio}
                          draggableId={caso.folio}
                          index={i}
                          isDragDisabled={!puedeMover}
                        >
                          {(drag, estadoDrag) => (
                            <li
                              ref={drag.innerRef}
                              {...drag.draggableProps}
                              {...drag.dragHandleProps}
                              className={`caso ${estadoDrag.isDragging ? 'caso--arrastrando' : ''} ${puedeMover ? '' : 'caso--bloqueado'}`}
                              aria-label={`Caso ${caso.folio}, estado ${caso.estado}`}
                            >
                              <TarjetaCaso caso={caso} titulos={titulos} ahora={ahora} />
                            </li>
                          )}
                        </Draggable>
                      ))}
                      {drop.placeholder}
                      {porEstado[estado].length === 0 && !estadoDrop.isDraggingOver && (
                        <li className="columna__vacia">Suelta aquí un caso</li>
                      )}
                    </ul>
                  )}
                </Droppable>
              </section>
            ))}
          </div>
        </DragDropContext>
      )}
    </section>
  )
}

export default Casos
