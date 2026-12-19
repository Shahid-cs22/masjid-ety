import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const apiTarget = process.env.VITE_LOCAL_API === 'true'
  ? 'http://localhost:5000'
  : 'https://masjid-ety.onrender.com';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: apiTarget,
        changeOrigin: true,
        secure: true
      },
      '/uploads': {
        target: apiTarget,
        changeOrigin: true,
        secure: true
      }
    }
  }
});
