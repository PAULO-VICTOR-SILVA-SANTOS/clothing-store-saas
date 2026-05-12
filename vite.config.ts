import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    /** Escuta em todas as interfaces (LAN); no mesmo PC prefira http://127.0.0.1:5173 se localhost falhar (IPv6). */
    host: true,
    port: 5173,
    proxy: {
      '/produtos': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/health': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/pedidos': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/upload': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/uploads': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/auth': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  preview: {
    host: true,
    port: 4173,
  },
})
