import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// /work is its own static page (work/index.html), so any static host serves it without SPA rewrites.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'work-page-dev-route',
      configureServer(server) {
        server.middlewares.use((req: { url?: string }, _res: unknown, next: () => void) => {
          if (req.url === '/work' || req.url?.startsWith('/work?')) req.url = '/work/' + (req.url.slice(5) || '')
          next()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        work: 'work/index.html',
      },
    },
  },
})
