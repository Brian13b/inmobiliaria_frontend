import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Swiper en su propio archivo: se cachea aparte y no se mezcla con el código de la app
        manualChunks(id) {
          if (id.includes('node_modules/swiper')) return 'swiper';
        },
      },
    },
  },
})
