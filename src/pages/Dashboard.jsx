import { useNavigate } from 'react-router-dom'
import { obtenerSesion, cerrarSesion } from '../utils/sesion.js'
import ListaObras from '../components/ListaObras.jsx'
import CentroNotificaciones from '../components/CentroNotificaciones.jsx'

// Muestras de la paleta (sirven también como evidencia para la captura)
const PALETA = [
  { nombre: 'Primario (boleta)', valor: '#602221', contraste: '12.01:1' },
  { nombre: 'Primario oscuro', valor: '#4A1A19', contraste: '14.45:1' },
  { nombre: 'Primario claro', valor: '#F9F1F0', contraste: 'fondo' },
  { nombre: 'Acento', valor: '#216060', contraste: '7.22:1' },
  { nombre: 'Error', valor: '#B3261E', contraste: '6.54:1' },
  { nombre: 'Éxito', valor: '#1D6B3A', contraste: '6.53:1' },
]

function Dashboard() {
  const navigate = useNavigate()
  const usuario = obtenerSesion()

  const salir = () => {
    cerrarSesion()
    navigate('/registro', { replace: true })
  }

  return (
    <section className="dashboard" aria-labelledby="titulo-dashboard">
      <div className="tarjeta tarjeta--ancha">
        <div className="dashboard__saludo">
          <div>
            <h2 id="titulo-dashboard">¡Hola, {usuario.nombre}!</h2>
            <p>
              Bienvenido a tu panel de REGISTRA-IP.{' '}
              <span className="etiqueta">{usuario.tipoCreador}</span>{' '}
              <span className={`rol rol--${usuario.rol.toLowerCase()}`}>{usuario.rol}</span>
            </p>
            <p className="texto-suave">{usuario.correo}</p>
          </div>
          <button type="button" className="boton boton--secundario" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <CentroNotificaciones />

      <ListaObras autor={usuario.nombre} />

      <div className="tarjeta tarjeta--ancha">
        <h2>Paleta del sistema</h2>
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
      </div>
    </section>
  )
}

export default Dashboard
