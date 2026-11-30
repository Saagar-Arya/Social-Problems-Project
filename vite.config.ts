import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Relative base so the build works when served from a GitHub Pages project
  // path (https://<user>.github.io/<repo>/) as well as from the root.
  base: './',
  plugins: [react()],
});
