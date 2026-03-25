import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.js'],
  format: ['cjs', 'esm'],
  loader: { '.js': 'jsx' },
  jsx: 'automatic',
  dts: false,
});