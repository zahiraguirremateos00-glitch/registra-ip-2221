import { Link } from 'react-router-dom'
import { PREFIJO_FOLIO } from '../../utils/obras.js'

function PasoConfirmacion({ datos, enviando, error, obraRegistrada, onConfirmar, onOtra }) {
  // Registro exitoso: se muestra el folio generado
  if (obraRegistrada) {
    return (
      <fieldset className="paso">
        <legend>4. ¡Obra registrada!</legend>
        <div className="folio" role="status">
          <p>Folio de registro</p>
          <p className="folio__numero">{obraRegistrada.folio}</p>
          <p>
            "{obraRegistrada.titulo}" · {obraRegistrada.categoria}
          </p>
        </div>
        <p className="texto-suave">
          Guarda este folio: es el comprobante del registro de tu obra en REGISTRA-IP.
        </p>
        <div className="wizard__botones">
          <Link className="boton boton--secundario" to={`/obras/${obraRegistrada.folio}`}>
            Ver obra y certificado
          </Link>
          <button type="button" className="boton" onClick={onOtra}>
            Registrar otra obra
          </button>
        </div>
      </fieldset>
    )
  }

  return (
    <fieldset className="paso">
      <legend>4. Confirma el registro</legend>
      <p>
        Vas a registrar <strong>"{datos.titulo}"</strong> en la categoría{' '}
        <strong>{datos.categoria}</strong>.
      </p>
      <p className="texto-suave">
        Al confirmar, tu obra recibirá un folio con el formato {PREFIJO_FOLIO}-###.
      </p>

      <div aria-live="assertive">
        {error && <p className="errores">{error}</p>}
      </div>

      <button type="button" className="boton" onClick={onConfirmar} disabled={enviando}>
        {enviando ? 'Registrando…' : 'Confirmar registro'}
      </button>
    </fieldset>
  )
}

export default PasoConfirmacion
