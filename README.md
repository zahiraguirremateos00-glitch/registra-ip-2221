# Zahir Aguirre Mateos
**Boleta:** 2026602221

## REGISTRA-IP
REGISTRA-IP — Registro y verificación de autoría. Proyecto de la materia Diseño de Interfaces de Usuario.

**Práctica 1:** Preparación del entorno de desarrollo (Node.js, VS Code, Git, Vite + React).

**Práctica 2:** Panel base y registro de creador. Layout responsivo con paleta personalizada (color primario `#602221`, derivado de la boleta; contraste 12.01:1 sobre blanco, cumple WCAG AA y AAA), formulario de registro con validación accesible, sesión en `localStorage` y ruta protegida para `/dashboard` con React Router.

**Práctica 3:** Wizard de registro de obra en 4 pasos (archivo, metadatos, vista previa y confirmación) con un solo `useReducer`, barra de progreso, validación por paso y envío con `fetch` + `FormData` al backend [registra-ip-server](https://github.com/zahiraguirremateos00-glitch/registra-ip-server). Cada obra recibe un folio `OBRA-2221-###`.

**Práctica 4:** Certificado descargable de registro. Vista de detalle de cada obra (`/obras/:folio`) con el botón "Descargar certificado", que genera con jsPDF un PDF A4 horizontal (`certificado-<folio>.pdf`) con título, obra, autor, fecha, folio, la leyenda "Registrado por: Zahir Aguirre Mateos" y un código QR con el folio (librería qrcode). El boceto está en [docs/boceto-certificado.png](docs/boceto-certificado.png).

**Práctica 5:** Galería de obras (`/galeria`) en CSS Grid con miniatura o ícono según el tipo de archivo, búsqueda en vivo por título o autor, filtro por categoría, orden por fecha y vista de detalle en modal con el botón de certificado. Criterios ISO 9241 aplicados y documentados en el código:
- **ISO 9241-411/410 (área táctil):** todos los controles miden mínimo 44 × 44 px (`src/App.css`).
- **ISO 9241-110 (retroalimentación / autodescriptividad):** loader con spinner y tarjetas esqueleto mientras cargan los datos, y contador "Mostrando X de Y obras" (`src/components/galeria/Cargando.jsx`, `src/pages/Galeria.jsx`).
- **ISO 9241-110 (controlabilidad):** el modal se cierra con botón, Esc o clic fuera y el foco regresa a la tarjeta (`src/components/galeria/ModalObra.jsx`).

**Práctica 6:** Comparador de similitud (`/obras/:folio/similares`), accesible desde el detalle de la obra. Muestra la obra original lado a lado con sus 3 coincidencias más altas (calculadas en el backend con `GET /obras/:folio/similares`), con un medidor circular y código de color: verde < 40 %, amarillo 40–70 %, rojo > 70 %. En las coincidencias rojas aparece "Reportar como plagio", que lleva a `/casos/nuevo` (formulario de la Práctica 7). Obras de prueba con similitud intencional: OBRA-2221-014 y OBRA-2221-015 (82 %).

**Práctica 7:** Expedientes de casos de plagio (`/casos`). "Reportar como plagio" del comparador crea el caso (`POST /casos`) con folio `CASO-2221-###`, precargando ambas obras y el porcentaje. Tablero de 3 columnas (Reportado, En revisión, Resuelto) con arrastrar y soltar (`@hello-pangea/dnd`, también con teclado); al soltar se envía `PATCH /casos/:folio/estado`. El backend solo permite Reportado → En revisión → Resuelto y responde 400 a cualquier otra transición; la tarjeta regresa a su columna y se muestra el motivo. Cada tarjeta indica cuánto tiempo lleva en su estado actual.

**Práctica 8:** Roles, permisos y centro de notificaciones.
- **Roles:** Creador (solo sus obras, tablero de casos en solo lectura), Moderador (además revisa y resuelve casos de cualquier creador) y Administrador (además gestiona usuarios en `/usuarios`). El rol lo regresa el backend al iniciar sesión y se guarda en `localStorage`; el menú muestra solo lo que permite el rol.
- **Usuarios de prueba** (botones en `/registro`): Zahir Aguirre Mateos (Creador), **Zahir Aguirre Mateos (Moderador)** y Administración REGISTRA-IP (Administrador).
- **Backend:** `PATCH /casos/:folio/estado` valida el header `x-rol` y responde **403** si no es Moderador o Administrador.
- **Notificaciones** (`CentroNotificaciones.jsx` en el panel): se generan solas por similitud mayor a 70 % y por cambios de estado de casos de tus obras; se consultan cada 10 s (`setInterval` + `fetch` a `GET /notificaciones`), se pueden marcar como leídas y la campana muestra cuántas faltan por leer.

**Práctica 9:** Evaluación heurística (10 heurísticas de Nielsen) y prueba de usabilidad. Correcciones aplicadas, una por commit:
- **H5 Prevención de errores:** al arrastrar un caso, las columnas no permitidas se bloquean y se resalta el siguiente paso válido.
- **H9 Recuperarse de errores:** mensajes de conexión en lenguaje simple con botón Reintentar (`ErrorConexion.jsx`).
- **H3 Control y libertad:** "Cerrar sesión" siempre visible en el encabezado.
- **H4 Consistencia:** "Entra o regístrate"; con sesión iniciada la página lo reconoce y la página de inicio lleva al panel.
- **H8 Diseño minimalista:** la paleta salió del Panel a `/guia-estilo`.
- **H10 Ayuda:** página `/ayuda` con preguntas frecuentes.

### Cómo correr todo
1. Backend (en la carpeta `registra-ip-server`): `npm install` y `npm run dev` → http://localhost:4000
2. Frontend (esta carpeta): `npm install` y `npm run dev` → http://localhost:5173