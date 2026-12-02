import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import pkg from './package.json' with { type: 'json' }

/**
 * Library build. Every runtime dependency is left external so the consuming app
 * resolves and de-duplicates them — bundling PDF.js or ExcelJS in here would
 * defeat the per-renderer code splitting and duplicate them for anyone who
 * already depends on them.
 */
const external = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
  'react/jsx-runtime',
]

export default defineConfig({
  plugins: [
    react(),
    // Roll every declaration into a single dist/index.d.ts. Per-file .d.ts output
    // keeps extensionless relative imports, which node16/nodenext consumers can't
    // resolve (#3); one self-contained file has none.
    dts({ tsconfigPath: './tsconfig.build.json', rollupTypes: true }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'doc-preview.js',
      cssFileName: 'doc-preview',
    },
    rollupOptions: {
      external: (id) => external.some((dep) => id === dep || id.startsWith(`${dep}/`)),
      output: { chunkFileNames: '[name]-[hash].js' },
    },
    sourcemap: true,
    target: 'es2022',
  },
})
