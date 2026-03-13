import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: 'https://github.com/contentbytesign-rgb/tes-travel-guide',
  plugins: [react(), tailwindcss()],
})