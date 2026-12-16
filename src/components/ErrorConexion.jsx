// =====================================================================
// Práctica 9 · Heurística 9 de Nielsen: ayudar a reconocer, diagnosticar y
// recuperarse de errores. Antes se mostraba "No se pudo conectar con el
// servidor (puerto 4000)": lenguaje técnico y sin salida. Ahora el mensaje
// explica en palabras simples qué pasó, qué puede hacer el usuario y ofrece
// un botón para reintentar sin perder su lugar.
// =====================================================================
export const MENSAJE_SIN_CONEXION =
  'No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'

function ErrorConexion({ mensaje = MENSAJE_SIN_CONEXION, onReintentar, tarjeta = false }) {
  const reintentar = onReintentar ?? (() => window.location.reload())
  return (
    <div className={`error-conexion ${tarjeta ? 'tarjeta' : ''}`} role="alert">
      <p className="error-conexion__titulo">
        <span aria-hidden="true">⚠</span> Algo salió mal
      </p>
      <p>{mensaje}</p>
      <button type="button" className="boton boton--secundario" onClick={reintentar}>
        Reintentar
      </button>
    </div>
  )
}

export default ErrorConexion
