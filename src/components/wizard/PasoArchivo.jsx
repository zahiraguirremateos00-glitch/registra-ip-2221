import { formatearTamano } from '../../utils/obras.js'

function PasoArchivo({ archivo, vistaPreviaUrl, onCambiar }) {
  return (
    <fieldset className="paso">
      <legend>1. Sube el archivo de tu obra</legend>
      <p className="texto-suave">
        Imagen, PDF, audio, video o documento. Este archivo es la evidencia de tu autoría.
      </p>

      <div className="campo">
        <label htmlFor="archivo">Archivo de la obra</label>
        <input
          id="archivo"
          type="file"
          required
          onChange={(e) => onCambiar(e.target.files[0] ?? null)}
        />
        <p className="campo__ayuda">Tamaño máximo: 20 MB.</p>
      </div>

      {archivo && (
        <div className="archivo-elegido">
          {vistaPreviaUrl && (
            <img src={vistaPreviaUrl} alt={`Vista previa de ${archivo.name}`} />
          )}
          <p>
            <strong>{archivo.name}</strong>
            <br />
            {archivo.type || 'tipo desconocido'} · {formatearTamano(archivo.size)}
          </p>
        </div>
      )}
    </fieldset>
  )
}

export default PasoArchivo
