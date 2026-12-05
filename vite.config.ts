import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages serves the site from /<repo-name>/, so the deploy workflow sets
// VITE_BASE=/will-it-fit/. Local dev and other hosts keep the default "/".
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
