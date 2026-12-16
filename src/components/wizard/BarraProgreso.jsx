import { PASOS } from '../../utils/obras.js'

// Barra de progreso: un círculo por paso, unidos por una línea
// terminado = true cuando la obra ya se registró (todos los pasos completos)
function BarraProgreso({ pasoActual, terminado = false }) {
  return (
    <nav aria-label="Progreso del registro">
      <p className="progreso__texto">
        Paso {pasoActual} de {PASOS.length}: <strong>{PASOS[pasoActual - 1]}</strong>
      </p>
      <ol className="progreso">
        {PASOS.map((nombre, i) => {
          const numero = i + 1
          const estado =
            numero < pasoActual || terminado
              ? 'completo'
              : numero === pasoActual
                ? 'actual'
                : 'pendiente'
          return (
            <li
              key={nombre}
              className={`progreso__paso progreso__paso--${estado}`}
              aria-current={estado === 'actual' ? 'step' : undefined}
            >
              <span className="progreso__circulo" aria-hidden="true">
                {estado === 'completo' ? '✓' : numero}
              </span>
              <span className="progreso__nombre">{nombre}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default BarraProgreso
