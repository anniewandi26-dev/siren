import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://anniewandi26-dev.github.io/siren/
const pagesBase = process.env.GITHUB_PAGES === '1' ? '/siren/' : '/'

// https://vite.dev/config/
export default defineConfig({
  base: pagesBase,
  plugins: [react()],
  server: {
    host: true,
    // Cloudflare quick tunnels / LAN previews must not be blocked
    allowedHosts: true,
    watch: {
      ignored: ['**/dist-standalone/**', '**/SIREN.html', '**/node_modules/**'],
    },
  },
})
