import { useEffect, useState } from 'react'
import Cargando from '../components/galeria/Cargando.jsx'
import { ROLES } from '../utils/roles.js'
import { cambiarRol, obtenerUsuarios } from '../utils/usuarios.js'

// Gestión de usuarios: solo Administrador (ruta protegida + 403 en el backend)
function GestionarUsuarios() {
  const [usuarios, setUsuarios] = useState(null)
  const [aviso, setAviso] = useState(null)

  useEffect(() => {
    let activo = true
    obtenerUsuarios()
      .then((u) => activo && setUsuarios(u))
      .catch((err) => activo && setAviso({ tipo: 'error', texto: err.message }))
    return () => {
      activo = false
    }
  }, [])

  const cambiar = async (correo, rol) => {
    try {
      const actualizado = await cambiarRol(correo, rol)
      setUsuarios((us) => us.map((u) => (u.correo === correo ? actualizado : u)))
      setAviso({ tipo: 'ok', texto: `${actualizado.nombre} ahora es ${actualizado.rol}.` })
    } catch (err) {
      setAviso({ tipo: 'error', texto: err.message })
    }
  }

  return (
    <section className="tarjeta tarjeta--ancha usuarios" aria-labelledby="titulo-usuarios">
      <h2 id="titulo-usuarios">Gestionar usuarios</h2>
      <p className="texto-suave">Asigna el rol de cada usuario. Solo el Administrador ve esta sección.</p>

      <div aria-live="polite">
        {aviso && <p className={aviso.tipo === 'error' ? 'errores' : 'aviso-ok'}>{aviso.texto}</p>}
      </div>

      {!usuarios && !aviso && <Cargando tarjetas={2} />}
      {usuarios && (
        <table className="tabla">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Correo</th>
              <th scope="col">Tipo</th>
              <th scope="col">Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.correo}>
                <td>{u.nombre}</td>
                <td>{u.correo}</td>
                <td>{u.tipoCreador}</td>
                <td>
                  <label className="sr-only" htmlFor={`rol-${u.correo}`}>
                    Rol de {u.nombre}
                  </label>
                  <select id={`rol-${u.correo}`} value={u.rol} onChange={(e) => cambiar(u.correo, e.target.value)}>
                    {ROLES.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

export default GestionarUsuarios
