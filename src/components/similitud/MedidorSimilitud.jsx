import { nivelSimilitud } from '../../utils/similitud.js'

const RADIO = 52
const CIRCUNFERENCIA = 2 * Math.PI * RADIO

// Medidor circular del porcentaje de similitud con código de color
function MedidorSimilitud({ porcentaje }) {
  const nivel = nivelSimilitud(porcentaje)
  const relleno = (porcentaje / 100) * CIRCUNFERENCIA

  return (
    <div
      className={`medidor medidor--${nivel.clase}`}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={porcentaje}
      aria-valuetext={`${porcentaje}%, ${nivel.etiqueta}`}
      aria-label="Porcentaje de similitud"
    >
      <svg viewBox="0 0 128 128" className="medidor__svg" aria-hidden="true">
        <circle className="medidor__fondo" cx="64" cy="64" r={RADIO} />
        <circle
          className="medidor__arco"
          cx="64"
          cy="64"
          r={RADIO}
          strokeDasharray={`${relleno} ${CIRCUNFERENCIA}`}
          transform="rotate(-90 64 64)"
        />
        <text x="64" y="72" textAnchor="middle" className="medidor__numero">
          {porcentaje}%
        </text>
      </svg>
      <p className="medidor__etiqueta">
        <span aria-hidden="true">{nivel.icono}</span> {nivel.etiqueta}
      </p>
    </div>
  )
}

export default MedidorSimilitud
