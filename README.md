# Zahir Aguirre Mateos
**Boleta:** 2026602221

## REGISTRA-IP
REGISTRA-IP — Registro y verificación de autoría. Proyecto de la materia Diseño de Interfaces de Usuario.

**Práctica 1:** Preparación del entorno de desarrollo (Node.js, VS Code, Git, Vite + React).

**Práctica 2:** Panel base y registro de creador. Layout responsivo con paleta personalizada (color primario `#602221`, derivado de la boleta; contraste 12.01:1 sobre blanco, cumple WCAG AA y AAA), formulario de registro con validación accesible, sesión en `localStorage` y ruta protegida para `/dashboard` con React Router.

**Práctica 3:** Wizard de registro de obra en 4 pasos (archivo, metadatos, vista previa y confirmación) con un solo `useReducer`, barra de progreso, validación por paso y envío con `fetch` + `FormData` al backend [registra-ip-server](https://github.com/zahiraguirremateos00-glitch/registra-ip-server). Cada obra recibe un folio `OBRA-2221-###`.

### Cómo correr todo
1. Backend (en la carpeta `registra-ip-server`): `npm install` y `npm run dev` → http://localhost:4000
2. Frontend (esta carpeta): `npm install` y `npm run dev` → http://localhost:5173