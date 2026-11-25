import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Multi-page static site: index.html is the main portfolio, phosphor.html
    // is the Phosphor Terminal product page. Vite's dev server serves any
    // .html file in the project root automatically; a production build needs
    // every entry listed explicitly (relative to the project root) or it
    // only emits index.html.
    rollupOptions: {
      input: {
        main: 'index.html',
        phosphor: 'phosphor.html',
      },
    },
  },
});
