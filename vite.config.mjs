import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

function jsxInJs() {
  return {
    name: 'jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
      if (!/\/src\/.*\.js$/.test(id)) return null;
      return transformWithOxc(code, id, { lang: 'jsx' });
    },
  };
}

export default defineConfig({
  plugins: [jsxInJs(), react()],
  build: {
    outDir: 'build',
    assetsDir: 'static',
    assetsInlineLimit: 0,
  },
  server: {
    port: 3000,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
