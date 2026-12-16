import { PREFIJO_FOLIO } from '../../utils/obras.js'

function PasoConfirmacion({ datos }) {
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
    </fieldset>
  )
}

export default PasoConfirmacion
