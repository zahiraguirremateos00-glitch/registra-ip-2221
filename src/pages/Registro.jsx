import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { guardarSesion, obtenerSesion } from '../utils/sesion.js'
import { iniciarSesion, USUARIOS_DE_PRUEBA } from '../utils/usuarios.js'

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
  const [enviando, setEnviando] = useState(false)
  const [cambiarUsuario, setCambiarUsuario] = useState(false)
  const sesion = obtenerSesion()

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  // El backend regresa el usuario con su rol; la sesión (con el rol) se guarda en localStorage
  const entrar = async (datosUsuario) => {
    setEnviando(true)
    try {
      const usuario = await iniciarSesion(datosUsuario)
      guardarSesion(usuario) // clave registraIpUsuario: { nombre, correo, tipoCreador, rol }
      navigate('/dashboard')
    } catch {
      setErrores({ servidor: 'No pudimos iniciar tu sesión. Revisa tu conexión a internet y vuelve a intentarlo.' })
    } finally {
      setEnviando(false)
    }
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)

    if (Object.keys(nuevosErrores).length > 0) return

    entrar({
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim().toLowerCase(),
      tipoCreador: datos.tipoCreador,
    })
  }

  const listaErrores = Object.values(errores)

  // Práctica 9 · Heurística 4 (consistencia): con la sesión ya iniciada, esta página
  // decía "Registro de creador" como si fueras nuevo. Ahora lo reconoce y ofrece seguir.
  if (sesion && !cambiarUsuario) {
    return (
      <section className="tarjeta" aria-labelledby="titulo-registro">
        <h2 id="titulo-registro">Ya iniciaste sesión</h2>
        <p>
          Estás conectado como <strong>{sesion.nombre}</strong>{' '}
          <span className={`rol rol--${sesion.rol.toLowerCase()}`}>{sesion.rol}</span>.
        </p>
        <div className="wizard__botones">
          <button type="button" className="boton boton--secundario" onClick={() => setCambiarUsuario(true)}>
            Cambiar de usuario
          </button>
          <Link className="boton" to="/dashboard">
            Ir a mi panel
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-registro">
      <h2 id="titulo-registro">Entra o regístrate</h2>
      <p>
        Protege y verifica la autoría de tus obras. Si ya tienes cuenta, escribe el mismo correo
        para entrar; si eres nuevo, te registramos como Creador.
      </p>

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

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>

      <div className="usuarios-prueba">
        <h3>Usuarios de prueba</h3>
        <p className="texto-suave">Entra con un rol distinto para probar los permisos.</p>
        <ul>
          {USUARIOS_DE_PRUEBA.map((u) => (
            <li key={u.correo}>
              <button
                type="button"
                className="boton boton--secundario usuarios-prueba__boton"
                onClick={() => entrar(u)}
                disabled={enviando}
              >
                <span>{u.nombre}</span>
                <span className={`rol rol--${u.rol.toLowerCase()}`}>{u.rol}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Registro
