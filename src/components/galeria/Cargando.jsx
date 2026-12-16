// =====================================================================
// ISO 9241-110 (Principios de diálogo) · Autodescriptividad / retroalimentación
// Mientras se piden las obras al servidor, la interfaz informa que está
// trabajando: un indicador giratorio, el texto "Cargando obras…" y tarjetas
// "esqueleto" con la misma forma que las reales. Así el usuario sabe que el
// sistema respondió a su acción y qué va a aparecer, en vez de ver una
// pantalla vacía que parece rota. role="status" lo anuncia al lector de
// pantalla sin interrumpir.
// =====================================================================
function Cargando({ tarjetas = 6 }) {
  return (
    <div className="cargando">
      <p className="cargando__texto" role="status">
        <span className="cargando__spinner" aria-hidden="true" />
        Cargando obras…
      </p>
      <div className="galeria__grid" aria-hidden="true">
        {Array.from({ length: tarjetas }, (_, i) => (
          <div className="tarjeta-obra tarjeta-obra--esqueleto" key={i}>
            <div className="tarjeta-obra__miniatura" />
            <div className="tarjeta-obra__cuerpo">
              <span className="esqueleto esqueleto--titulo" />
              <span className="esqueleto" />
              <span className="esqueleto esqueleto--corto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Cargando
