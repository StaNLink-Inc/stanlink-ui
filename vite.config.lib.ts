import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(dirname, 'src/index.ts'),
      name: 'StanLinkUI',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      // Regexes so subpath imports (@mui/material/Accordion, react/jsx-runtime,
      // @mui/x-date-pickers/DatePicker, ...) stay external instead of being
      // bundled into dist, which shipped a second copy of React/MUI internals.
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@mui\//,
        /^@emotion\//,
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
    sourcemap: true,
  },
});
