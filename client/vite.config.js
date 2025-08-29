import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
require('dotenv').config({ path: '../.env' });

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});