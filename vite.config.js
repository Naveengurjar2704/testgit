import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // This is the magic fix for React Router + Vite
    dedupe: ['react', 'react-dom', 'react-router-dom']
  }
})