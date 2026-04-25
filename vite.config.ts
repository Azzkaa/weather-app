import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // This fixes the ERR_FILE_NOT_FOUND error
  plugins: [
    react()
  ],
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
  }
})