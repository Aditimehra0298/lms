import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // host: true — IPv4 + IPv6 so localhost works
  server: {
    port: 5173,
    strictPort: false,
    host: true,
    // Dev: browser calls /api → forwarded to Express (start backend: cd backend && npm run dev)
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
    },
  },
  // npm run preview — same proxy so VITE_API_URL=/api works locally
  preview: {
    port: 4173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
    },
  },
})
