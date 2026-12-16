import { CATEGORIAS, TITULO_MINIMO } from '../../utils/obras.js'

function PasoMetadatos({ datos, onCampo }) {
  const largoTitulo = datos.titulo.trim().length
  const tituloValido = largoTitulo >= TITULO_MINIMO

  return (
    <fieldset className="paso">
      <legend>2. Describe tu obra</legend>

      <div className="campo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          value={datos.titulo}
          onChange={(e) => onCampo('titulo', e.target.value)}
          aria-describedby="ayuda-titulo"
          aria-invalid={datos.titulo !== '' && !tituloValido}
          required
        />
        <p id="ayuda-titulo" className={tituloValido ? 'campo__ok' : 'campo__ayuda'}>
          {largoTitulo}/{TITULO_MINIMO} caracteres mínimo {tituloValido && '✓'}
        </p>
      </div>

      <div className="campo">
        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          value={datos.categoria}
          onChange={(e) => onCampo('categoria', e.target.value)}
          required
        >
          <option value="">-- Selecciona una categoría --</option>
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="descripcion">Descripción (opcional)</label>
        <textarea
          id="descripcion"
          rows="4"
          value={datos.descripcion}
          onChange={(e) => onCampo('descripcion', e.target.value)}
        />
      </div>
    </fieldset>
  )
}

export default PasoMetadatos
