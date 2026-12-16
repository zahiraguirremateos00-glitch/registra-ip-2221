import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerObra } from '../utils/obras.js'
import BotonCertificado from '../components/BotonCertificado.jsx'
import DatosObra from '../components/DatosObra.jsx'
import ErrorConexion from '../components/ErrorConexion.jsx'
import Cargando from '../components/galeria/Cargando.jsx'

// Vista de detalle: metadatos de una obra individual
function DetalleObra() {
  const { folio } = useParams()
  const [obra, setObra] = useState(undefined) // undefined = cargando, null = no existe
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    obtenerObra(folio)
      .then((o) => activo && setObra(o))
      .catch(() => activo && setError('No pudimos cargar la información. Revisa tu conexión a internet y vuelve a intentarlo en unos segundos.'))
    return () => {
      activo = false
    }
  }, [folio])

  if (error) return <ErrorConexion tarjeta />
  if (obra === undefined) return <Cargando tarjetas={1} />
  if (obra === null) {
    return (
      <section className="tarjeta">
        <h2>Obra no encontrada</h2>
        <p>No existe una obra con el folio {folio}.</p>
        <Link to="/galeria">Volver a la galería</Link>
      </section>
    )
  }

  return (
    <section className="tarjeta tarjeta--ancha detalle" aria-labelledby="titulo-detalle">
      <p className="detalle__migas">
        <Link to="/galeria">Galería</Link> / {obra.folio}
      </p>

      <div className="detalle__encabezado">
        <div>
          <p className="obra__folio">{obra.folio}</p>
          <h2 id="titulo-detalle">{obra.titulo}</h2>
          <span className="etiqueta">{obra.categoria}</span>
        </div>
        <div className="detalle__acciones">
          <Link className="boton boton--secundario" to={`/obras/${obra.folio}/similares`}>
            Comparar similitud
          </Link>
          <BotonCertificado obra={obra} />
        </div>
      </div>

      <DatosObra obra={obra} />
    </section>
  )
}

export default DetalleObra
