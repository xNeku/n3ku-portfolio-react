import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  esbuild: {
    target: 'esnext',  // Asegura que el target es "esnext"
    supported: {        // Fuerza el soporte de top-level await
      'top-level-await': true
    }
  },
  build: {
    target: 'esnext',   // Asegura que el build apunte a ESNext
  }
  
  
  
})
