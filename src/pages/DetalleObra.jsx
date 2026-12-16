import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { API_URL, formatearFecha, formatearTamano, obtenerObra } from '../utils/obras.js'
import { descargarCertificado } from '../utils/generarCertificado.js'

// Vista de detalle: metadatos de una obra individual
function DetalleObra() {
  const { folio } = useParams()
  const [obra, setObra] = useState(undefined) // undefined = cargando, null = no existe
  const [error, setError] = useState('')
  const [generando, setGenerando] = useState(false)

  const descargar = async () => {
    setGenerando(true)
    try {
      await descargarCertificado(obra)
    } finally {
      setGenerando(false)
    }
  }

  useEffect(() => {
    let activo = true
    obtenerObra(folio)
      .then((o) => activo && setObra(o))
      .catch(() => activo && setError('No se pudo conectar con el servidor (puerto 4000).'))
    return () => {
      activo = false
    }
  }, [folio])

  if (error) return <p className="tarjeta errores">{error}</p>
  if (obra === undefined) return <p className="tarjeta texto-suave">Cargando…</p>
  if (obra === null) {
    return (
      <section className="tarjeta">
        <h2>Obra no encontrada</h2>
        <p>No existe una obra con el folio {folio}.</p>
        <Link to="/dashboard">Volver al panel</Link>
      </section>
    )
  }

  const urlArchivo = `${API_URL}${obra.archivo.url}`
  const esImagen = obra.archivo.tipo.startsWith('image/')

  return (
    <section className="tarjeta tarjeta--ancha detalle" aria-labelledby="titulo-detalle">
      <p className="detalle__migas">
        <Link to="/dashboard">Panel</Link> / {obra.folio}
      </p>

      <div className="detalle__encabezado">
        <div>
          <p className="obra__folio">{obra.folio}</p>
          <h2 id="titulo-detalle">{obra.titulo}</h2>
          <span className="etiqueta">{obra.categoria}</span>
        </div>
        <button type="button" className="boton" onClick={descargar} disabled={generando}>
          {generando ? 'Generando…' : 'Descargar certificado'}
        </button>
      </div>

      <div className="resumen">
        {esImagen && <img className="resumen__imagen" src={urlArchivo} alt={obra.titulo} />}
        <dl className="resumen__datos">
          <dt>Autor</dt>
          <dd>{obra.autor}</dd>
          <dt>Fecha de registro</dt>
          <dd>{formatearFecha(obra.fechaRegistro)}</dd>
          <dt>Descripción</dt>
          <dd>{obra.descripcion || 'Sin descripción'}</dd>
          <dt>Archivo</dt>
          <dd>
            <a href={urlArchivo} target="_blank" rel="noreferrer">
              {obra.archivo.nombreOriginal}
            </a>{' '}
            ({formatearTamano(obra.archivo.tamano)})
          </dd>
        </dl>
      </div>
    </section>
  )
}

export default DetalleObra
