import { useState } from 'react'
import { descargarCertificado } from '../utils/generarCertificado.js'
import { obtenerSesion } from '../utils/sesion.js'
import { esPropia, puede } from '../utils/roles.js'

// Botón "Descargar certificado" (Práctica 4), reutilizado en el detalle y en la galería.
// Práctica 8: un Creador solo puede descargar el certificado de sus propias obras.
function BotonCertificado({ obra }) {
  const [generando, setGenerando] = useState(false)
  const usuario = obtenerSesion()

  if (!esPropia(obra, usuario) && !puede(usuario, 'verTodasLasObras')) {
    return <p className="texto-suave">El certificado solo lo descarga el autor de la obra.</p>
  }

  const descargar = async () => {
    setGenerando(true)
    try {
      await descargarCertificado(obra)
    } finally {
      setGenerando(false)
    }
  }

  return (
    <button type="button" className="boton" onClick={descargar} disabled={generando}>
      {generando ? 'Generando…' : 'Descargar certificado'}
    </button>
  )
}

export default BotonCertificado
