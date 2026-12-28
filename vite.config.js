import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false
  },
  build: {
    // The built-in catalog is one large data file
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        // Kept apart, so browsers do not download libraries and data again when only the code changes
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (/\/src\/data\/(?!screenshots\/)/.test(id)) return 'catalog';
        }
      }
    }
  }
});
