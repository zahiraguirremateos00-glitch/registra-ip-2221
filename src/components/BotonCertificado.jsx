import { useState } from 'react'
import { descargarCertificado } from '../utils/generarCertificado.js'

// Botón "Descargar certificado" (Práctica 4), reutilizado en el detalle y en la galería
function BotonCertificado({ obra }) {
  const [generando, setGenerando] = useState(false)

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
