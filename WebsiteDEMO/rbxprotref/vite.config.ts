import vue from '@vitejs/plugin-vue'
import yaml from '@modyfi/vite-plugin-yaml'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const dataDir = fileURLToPath(new URL('../../reference', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), yaml()],
    resolve: {
    alias: {
      '@reference': dataDir,
    },
  },
    server: {
    fs: {
      allow: ['.', dataDir],   // lets the dev server read outside the project root
    },
  },
})
