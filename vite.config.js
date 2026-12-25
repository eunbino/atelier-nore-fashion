import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed to GitHub Pages at https://eunbino.github.io/atelier-nore-fashion/
// Change `base` to '/' when serving from a custom domain or root path.
export default defineConfig({
  base: '/atelier-nore-fashion/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0
  }
})
