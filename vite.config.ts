import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import path from 'path';
import { execFileSync } from 'node:child_process';

// Date of the last real content change (last git commit; today outside git).
// Shown as "Last updated" in the footer and used as the home page dateModified,
// so it only moves when the site actually changes, not on every rebuild.
let contentDay = new Date().toISOString().slice(0, 10);
try {
  contentDay = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim() || contentDay;
} catch {
  // not a git checkout
}
const buildDate = new Date(`${contentDay}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
    __CONTENT_DATE__: JSON.stringify(contentDay),
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
