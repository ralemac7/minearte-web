import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'

// GitHub Pages sirve archivos: /tienda/ necesita su propio index.html
const shopPage = () => ({
  name: 'pagina-tienda',
  apply: 'build',
  closeBundle() {
    for (const page of ['tienda', 'legal']) {
      mkdirSync(`dist/${page}`, { recursive: true })
      copyFileSync('dist/index.html', `dist/${page}/index.html`)
    }
  },
})

export default defineConfig({
  plugins: [react(), shopPage()],
})
