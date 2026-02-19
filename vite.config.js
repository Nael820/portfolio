import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main:    resolve(__dirname, 'index.html'),
        projets: resolve(__dirname, 'projets.html'),
        apropos: resolve(__dirname, 'apropos.html'),
        contact: resolve(__dirname, 'contact.html'),
      }
    }
  }
})