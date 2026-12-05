import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import path from 'path';

// Build date, shown as "Last updated" in the footer so readers and crawlers can
// see how fresh the content is.
const buildDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
