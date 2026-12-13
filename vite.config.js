import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // './' membuat hasil build jalan di Vercel maupun GitHub Pages
  base: './',
  plugins: [vue()],
})
