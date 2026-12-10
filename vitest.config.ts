import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackStart } from '@tanstack/start-vite-plugin'

export default defineConfig({
  plugins: [
    react(),
    tanstackStart({
      ssr: false, // ¡IMPORTANTE! Desactivar SSR para sitio estático
    }),
  ],
  base: '/salud-y-negocio-digital-29/',
})
