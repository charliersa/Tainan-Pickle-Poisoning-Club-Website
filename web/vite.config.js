import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project site is served from /<repo-name>/
  base: '/Tainan-Pickle-Poisoning-Club-Website/',
  plugins: [react()],
})
