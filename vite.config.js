import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar em GitHub Pages (subpasta) ou Vercel sem ajustes.
export default defineConfig({
  plugins: [react()],
  base: './',
})
