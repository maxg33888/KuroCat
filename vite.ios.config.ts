import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Builds the in-app pet page that Capacitor wraps into the iOS app (ios/).
export default defineConfig({
  base: './',
  build: {
    target: ['safari15'],
    outDir: resolve(__dirname, 'dist-ios'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'ios.html'),
      },
    },
  },
});
