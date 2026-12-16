import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Práctica 10: Progressive Web App (manifest + service worker generado por Workbox)
    VitePWA({
      registerType: 'autoUpdate', // el service worker se actualiza solo al publicar una versión nueva
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'REGISTRA-IP',
        short_name: 'REGISTRA-IP',
        description: 'Registro y verificación de autoría de obras creativas, con certificado, comparador de similitud y casos de plagio.',
        lang: 'es-MX',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#602221', // color personalizado de la Práctica 2 (boleta 2026602221)
        background_color: '#F9F1F0',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // La interfaz (HTML, JS, CSS, íconos) queda en caché para abrir rápido y sin conexión;
        // los datos (obras, casos) siempre se piden al backend para que estén al día.
        globPatterns: ['**/*.{js,css,html,svg,png}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
