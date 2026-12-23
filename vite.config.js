import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { renderHTML } from './render-html.js';

const dataFile = fileURLToPath(new URL('./cv.json', import.meta.url));

export default defineConfig({
  plugins: [{
    name: 'render-cv',
    transformIndexHtml: {
      order: 'pre',
      handler: template => renderHTML({ template }),
    },
    handleHotUpdate({ file, server }) {
      if (file === dataFile) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  }],
});
