import { defineConfig } from 'vite'

export default defineConfig({
  server: { host: true, port: 5173 },
  preview: { allowedHosts: ['scribe-web-production-776fa719.up.railway.app', 'healthcheck.railway.app'] },
  build: { target: 'esnext', rollupOptions: { input: ['index.html', 'web.html', 'workspace.html'] } },
})
