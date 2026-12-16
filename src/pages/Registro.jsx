import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { guardarSesion } from '../utils/sesion.js'

const TIPOS_CREADOR = ['Diseñador', 'Fotógrafo', 'Escritor', 'Cineasta']

// Formato básico de correo: algo@dominio.ext (sin espacios)
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validar(datos) {
  const errores = {}

  if (!datos.nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.'
  }

  if (!datos.correo.trim()) {
    errores.correo = 'El correo es obligatorio.'
  } else if (!REGEX_CORREO.test(datos.correo.trim())) {
    errores.correo = 'El correo no tiene un formato válido (ejemplo: nombre@correo.com).'
  }

  if (!datos.tipoCreador) {
    errores.tipoCreador = 'Selecciona un tipo de creador.'
  }

  return errores
}

function Registro() {
  const navigate = useNavigate()
  const [datos, setDatos] = useState({ nombre: '', correo: '', tipoCreador: '' })
  const [errores, setErrores] = useState({})

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)

    if (Object.keys(nuevosErrores).length > 0) return

    const usuario = {
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim().toLowerCase(),
      tipoCreador: datos.tipoCreador,
      fechaRegistro: new Date().toISOString(),
    }
    guardarSesion(usuario) // se guarda con la clave registraIpUsuario
    navigate('/dashboard')
  }

  const listaErrores = Object.values(errores)

  return (
    <section className="tarjeta" aria-labelledby="titulo-registro">
      <h2 id="titulo-registro">Registro de creador</h2>
      <p>Regístrate para proteger y verificar la autoría de tus obras.</p>

      {/* Contenedor de errores: siempre existe en el DOM para que el lector
          de pantalla anuncie los cambios gracias a aria-live="polite" */}
      <div className="errores" aria-live="polite">
        {listaErrores.length > 0 && (
          <>
            <strong>Revisa los siguientes campos:</strong>
            <ul>
              {listaErrores.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <div className="campo">
          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            value={datos.nombre}
            onChange={manejarCambio}
            aria-invalid={Boolean(errores.nombre)}
            aria-describedby={errores.nombre ? 'error-nombre' : undefined}
          />
          {errores.nombre && (
            <p id="error-nombre" className="campo__error">{errores.nombre}</p>
          )}
        </div>

        <div className="campo">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            name="correo"
            type="email"
            autoComplete="email"
            value={datos.correo}
            onChange={manejarCambio}
            aria-invalid={Boolean(errores.correo)}
            aria-describedby={errores.correo ? 'error-correo' : undefined}
          />
          {errores.correo && (
            <p id="error-correo" className="campo__error">{errores.correo}</p>
          )}
        </div>

        <div className="campo">
          <label htmlFor="tipoCreador">Tipo de creador</label>
          <select
            id="tipoCreador"
            name="tipoCreador"
            value={datos.tipoCreador}
            onChange={manejarCambio}
            aria-invalid={Boolean(errores.tipoCreador)}
            aria-describedby={errores.tipoCreador ? 'error-tipo' : undefined}
          >
            <option value="">-- Selecciona una opción --</option>
            {TIPOS_CREADOR.map((tipo) => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
          {errores.tipoCreador && (
            <p id="error-tipo" className="campo__error">{errores.tipoCreador}</p>
          )}
        </div>

        <button type="submit" className="boton">Registrarme</button>
      </form>
    </section>
  )
}

export default Registro
