import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        graphics: resolve(__dirname, 'src/graphics/index.ts'),
        
        // physics: resolve(__dirname, 'src/physics/index.ts'),
        // audio: resolve(__dirname, 'src/audio/index.ts'),
        // input: resolve(__dirname, 'src/input/index.ts'),
        // ecs: resolve(__dirname, 'src/ecs/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      output: {
        entryFileNames: '[name]/index.js', // garante que cada módulo vá para sua pasta
      },
    },
  },
});