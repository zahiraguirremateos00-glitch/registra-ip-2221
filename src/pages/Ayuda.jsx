import { Link } from 'react-router-dom'

// =====================================================================
// Práctica 9 · Heurística 10 de Nielsen (ayuda y documentación): el sistema
// no tenía ninguna ayuda. Esta página responde las dudas más comunes en
// lenguaje sencillo, con enlaces directos a cada función. Está en el menú
// siempre, con o sin sesión.
// =====================================================================
const PREGUNTAS = [
  {
    p: '¿Qué es REGISTRA-IP?',
    r: 'Un sistema para registrar tus obras (diseños, fotos, textos, música, video) y dejar constancia de que son tuyas, con un folio y un certificado descargable.',
  },
  {
    p: '¿Cómo registro una obra?',
    r: (
      <>
        Entra a <Link to="/registrar-obra">Registrar obra</Link> y sigue los 4 pasos: sube el
        archivo, escribe el título (mínimo 5 letras) y la categoría, revisa la vista previa y
        confirma. El botón "Siguiente" se activa cuando el paso está completo.
      </>
    ),
  },
  {
    p: '¿Qué es el folio OBRA-2221-###?',
    r: 'Es el número único que recibe cada obra al registrarse (por ejemplo, OBRA-2221-014). Sirve como comprobante y aparece en el certificado y en su código QR.',
  },
  {
    p: '¿Cómo descargo el certificado de mi obra?',
    r: 'Abre tu obra (desde el Panel o la galería) y presiona "Descargar certificado". Se descarga un PDF con el folio, tu nombre, la fecha y un código QR.',
  },
  {
    p: '¿Qué significa el porcentaje de similitud?',
    r: 'En "Comparar similitud" el sistema compara las palabras del título y la descripción con las de otras obras. Verde = menos de 40 % (baja), amarillo = 40 % a 70 % (media), rojo = más de 70 % (alta). Es una comparación orientativa, no un dictamen.',
  },
  {
    p: '¿Cómo reporto un posible plagio?',
    r: 'Cuando una coincidencia sale en rojo (más de 70 %), aparece el botón "Reportar como plagio". Revisa los datos y presiona "Crear caso de plagio": se genera un folio CASO-2221-###.',
  },
  {
    p: '¿Qué significan los estados de un caso?',
    r: (
      <>
        En el <Link to="/casos">tablero de casos</Link>: <strong>Reportado</strong> (nuevo),{' '}
        <strong>En revisión</strong> (alguien lo está analizando) y <strong>Resuelto</strong>{' '}
        (tiene dictamen). Avanza siempre en ese orden; no se puede resolver un caso sin revisarlo.
      </>
    ),
  },
  {
    p: '¿Qué puede hacer cada rol?',
    r: 'Creador: registra y ve sus propias obras y consulta sus casos. Moderador: además revisa y resuelve casos de cualquier creador. Administrador: además asigna roles en "Gestionar usuarios".',
  },
  {
    p: '¿Cómo funcionan las notificaciones?',
    r: 'En tu Panel, la campana muestra cuántos avisos no has leído. Te avisamos cuando una de tus obras tiene una similitud alta o cuando cambia el estado de un caso que la involucra.',
  },
  {
    p: 'Me aparece "Algo salió mal", ¿qué hago?',
    r: 'Significa que no se pudo cargar la información. Revisa tu conexión a internet y presiona "Reintentar". Tus datos no se pierden.',
  },
]

function Ayuda() {
  return (
    <section className="tarjeta tarjeta--ancha ayuda" aria-labelledby="titulo-ayuda">
      <h2 id="titulo-ayuda">Ayuda</h2>
      <p className="texto-suave">Preguntas frecuentes sobre REGISTRA-IP. Haz clic en una pregunta para ver la respuesta.</p>
      <div className="ayuda__lista">
        {PREGUNTAS.map(({ p, r }) => (
          <details key={p} className="ayuda__item">
            <summary>{p}</summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Ayuda
