# REGISTRA-IP

**Registro y verificación de autoría de obras creativas.**
Proyecto final de la materia **Diseño de Interfaces de Usuario** — UPIICSA, Instituto Politécnico Nacional.
Maestra Fátima Margarita Lechuga Blanco.

| | |
|---|---|
| **Alumno** | Zahir Aguirre Mateos |
| **Boleta** | 2026602221 |
| **Aplicación publicada (frontend)** | https://registra-ip-2221.vercel.app |
| **API publicada (backend)** | https://registra-ip-server-2221.onrender.com |
| **Repositorio del backend** | https://github.com/zahiraguirremateos00-glitch/registra-ip-server |

## ¿Qué es?
REGISTRA-IP permite a diseñadores, fotógrafos, escritores y cineastas **registrar sus obras** y dejar constancia de su autoría:

1. **Registrar una obra** en un asistente de 4 pasos (archivo, datos, vista previa y confirmación). Cada obra recibe un folio único `OBRA-2221-###`.
2. **Descargar un certificado PDF** con el folio, el autor, la fecha y un código QR.
3. **Explorar la galería** con búsqueda, filtro por categoría y orden por fecha.
4. **Comparar la similitud** de una obra con las demás (verde / amarillo / rojo) y **reportar un posible plagio**.
5. **Dar seguimiento a los casos** (`CASO-2221-###`) en un tablero Reportado → En revisión → Resuelto, con arrastrar y soltar.
6. **Roles** (Creador, Moderador, Administrador) y **notificaciones** automáticas.
7. Se **instala como app** en el celular (Progressive Web App), sin tiendas de aplicaciones.

## Instalar la app en el celular (PWA)
**Android (Chrome)**
1. Abre https://registra-ip-2221.vercel.app en Chrome.
2. Toca el menú **⋮** → **Agregar a pantalla de inicio** (o **Instalar app**).
3. Confirma con **Instalar**. El ícono vino con "IP" aparece en tu pantalla de inicio.

**iPhone (Safari)**
1. Abre https://registra-ip-2221.vercel.app en Safari.
2. Toca **Compartir** (cuadro con flecha) → **Agregar a pantalla de inicio**.
3. Toca **Agregar**.

La app se abre a pantalla completa, sin la barra del navegador, con el color de la marca (`#602221`).

## Usuarios de prueba
En la pantalla **Entra o regístrate** hay botones para entrar con un rol:

| Usuario | Rol | Puede |
|---|---|---|
| Zahir Aguirre Mateos | Creador | Registrar y ver sus obras, comparar, reportar; casos en solo lectura |
| Zahir Aguirre Mateos (Moderador) | Moderador | Además, mover casos entre estados |
| Administración REGISTRA-IP | Administrador | Además, asignar roles en "Gestionar usuarios" |

También puedes registrarte con tu nombre y correo: entras como Creador.

## Tecnologías
- **Frontend:** React 19 + Vite, React Router, jsPDF + qrcode (certificados), @hello-pangea/dnd (tablero), vite-plugin-pwa (PWA). Desplegado en **Vercel**.
- **Backend:** Node.js + Express 5, multer (archivos), datos en JSON. Desplegado en **Render** ([registra-ip-server](https://github.com/zahiraguirremateos00-glitch/registra-ip-server)).

## Correr en local
1. Backend (carpeta `registra-ip-server`): `npm install` y `npm run dev` → http://localhost:4000
2. Frontend (esta carpeta): `npm install` y `npm run dev` → http://localhost:5173
3. Versión de producción con PWA: `npm run build` y `npm run preview` → http://localhost:4173

Para apuntar a otro backend, crea `.env.local` con `VITE_API_URL=<url>` (ver `.env.example`).

## Despliegue
- **Frontend (Vercel):** importar este repositorio en Vercel con el nombre de proyecto `registra-ip-2221` (subdominio `registra-ip-2221.vercel.app`), preset Vite y la variable de entorno `VITE_API_URL=https://registra-ip-server-2221.onrender.com`. `vercel.json` redirige todas las rutas a `index.html` (React Router) y evita que `sw.js` quede en caché.
- **Backend (Render):** en el repositorio del backend, `render.yaml` crea el servicio web gratuito `registra-ip-server-2221`.

**Limitación del plan gratuito de Render:** el servidor se "duerme" tras unos 15 minutos sin uso (la primera petición tarda cerca de un minuto en despertarlo) y no guarda archivos de forma permanente. Al reiniciar se cargan automáticamente las obras y casos de demostración de `semilla/`; lo que se registre después se pierde en el siguiente reinicio.

## Historial por práctica
**Práctica 1:** Preparación del entorno de desarrollo (Node.js, VS Code, Git, Vite + React).

**Práctica 2:** Panel base y registro de creador. Layout responsivo con paleta personalizada (color primario `#602221`, derivado de la boleta; contraste 12.01:1 sobre blanco, cumple WCAG AA y AAA), formulario de registro con validación accesible, sesión en `localStorage` y ruta protegida para `/dashboard`.

**Práctica 3:** Wizard de registro de obra en 4 pasos con un solo `useReducer`, barra de progreso, validación por paso y envío con `fetch` + `FormData` al backend. Folio `OBRA-2221-###`.

**Práctica 4:** Certificado descargable con jsPDF (A4 horizontal) con la leyenda "Registrado por: Zahir Aguirre Mateos" y un QR con el folio. Boceto en [docs/boceto-certificado.png](docs/boceto-certificado.png).

**Práctica 5:** Galería en CSS Grid con búsqueda, filtro por categoría, orden por fecha y detalle en modal. Criterios ISO 9241: área táctil mínima de 44 × 44 px (9241-411/410), retroalimentación con loader y contador (9241-110) y controlabilidad del modal (9241-110).

**Práctica 6:** Comparador de similitud (índice de Jaccard sobre palabras clave, simulación educativa) con medidor circular verde / amarillo / rojo y botón "Reportar como plagio" para coincidencias mayores a 70 %.

**Práctica 7:** Expedientes de casos `CASO-2221-###` con tablero de arrastrar y soltar. El backend solo permite Reportado → En revisión → Resuelto (400 en cualquier otra transición).

**Práctica 8:** Roles Creador / Moderador / Administrador con menú condicional y 403 en el backend (header `x-rol`); centro de notificaciones con consulta cada 10 s, marcado de leídas y contador.

**Práctica 9:** Evaluación heurística (Nielsen) y prueba de usabilidad con 2 usuarios (SUS promedio 60.0). Correcciones: H5 columnas bloqueadas al arrastrar, H9 errores comprensibles con Reintentar, H3 cerrar sesión siempre visible, H4 "Entra o regístrate", H8 paleta fuera del Panel, H10 página de Ayuda.

**Práctica 10:** Revisión final de accesibilidad (todo el texto de al menos 14 px, `alt` en todas las imágenes, todas las combinaciones de color cumplen WCAG AA, mínimo 5.41:1), consistencia visual (enlaces con la paleta, indicador de carga único), **Progressive Web App** (`vite-plugin-pwa`, manifest con `theme_color #602221` e íconos de 192 y 512 px, service worker con actualización automática) y despliegue en Vercel y Render.
