// Guía de estilo de REGISTRA-IP (paleta de la Práctica 2).
// Práctica 9 · Heurística 8 (diseño estético y minimalista): antes la paleta se
// mostraba en el Panel del usuario, donde no le sirve para nada y lo distraía de
// sus obras y notificaciones. Ahora vive en su propia página, enlazada en el pie.
const PALETA = [
  { nombre: 'Primario (boleta)', valor: '#602221', contraste: '12.01:1' },
  { nombre: 'Primario oscuro', valor: '#4A1A19', contraste: '14.45:1' },
  { nombre: 'Primario claro', valor: '#F9F1F0', contraste: 'fondo' },
  { nombre: 'Acento', valor: '#216060', contraste: '7.22:1' },
  { nombre: 'Error', valor: '#B3261E', contraste: '6.54:1' },
  { nombre: 'Éxito', valor: '#1D6B3A', contraste: '6.53:1' },
]

function GuiaEstilo() {
  return (
    <section className="tarjeta tarjeta--ancha" aria-labelledby="titulo-guia">
      <h2 id="titulo-guia">Guía de estilo · Paleta del sistema</h2>
      <p className="texto-suave">Color primario derivado de la boleta 2026602221. Contraste medido sobre blanco.</p>
      <div className="paleta">
        {PALETA.map((c) => (
          <div className="muestra" key={c.valor}>
            <div className="muestra__color" style={{ background: c.valor }} />
            <p>
              <strong>{c.nombre}</strong>
              <br />
              {c.valor} · {c.contraste}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default GuiaEstilo
