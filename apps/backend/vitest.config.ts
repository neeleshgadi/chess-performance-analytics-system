import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../../packages/shared-types/src'),
      // stockfish package.json points to a non-existent src/stockfish.js;
      // map to the actual WASM-less single-threaded build for Node tests
      stockfish: path.resolve(
        __dirname,
        '../../node_modules/stockfish/src/stockfish-nnue-16-single.js'
      ),
    },
  },
  test: {
    environment: 'node',
    globals: false,
    // Give integration tests (real Stockfish) plenty of time
    testTimeout: 60000,
    hookTimeout: 30000,
  },
})
