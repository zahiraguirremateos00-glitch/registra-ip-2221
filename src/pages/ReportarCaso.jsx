import { Link, useSearchParams } from 'react-router-dom'

// Destino del botón "Reportar como plagio" (Práctica 6).
// Recibe los folios por la URL: /casos/nuevo?obra=...&coincidencia=...&similitud=...
// El formulario completo de reporte de caso se construye en la Práctica 7.
function ReportarCaso() {
  const [params] = useSearchParams()
  const obra = params.get('obra')
  const coincidencia = params.get('coincidencia')
  const similitud = params.get('similitud')

  return (
    <section className="tarjeta tarjeta--ancha" aria-labelledby="titulo-caso">
      <h2 id="titulo-caso">Reportar caso de posible plagio</h2>
      {obra && coincidencia ? (
        <dl className="resumen__datos">
          <dt>Obra afectada</dt>
          <dd>
            <Link to={`/obras/${obra}`}>{obra}</Link>
          </dd>
          <dt>Posible copia</dt>
          <dd>
            <Link to={`/obras/${coincidencia}`}>{coincidencia}</Link>
          </dd>
          <dt>Similitud detectada</dt>
          <dd>{similitud}%</dd>
        </dl>
      ) : (
        <p>No se indicaron las obras a reportar.</p>
      )}
      <p className="texto-suave">El formulario de reporte de caso se completa en la Práctica 7.</p>
    </section>
  )
}

export default ReportarCaso
