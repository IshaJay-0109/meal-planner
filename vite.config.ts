import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: { target: 'es2020', outDir: 'dist' },
  base: './',
  server: { port: 3000, host: true },
})
