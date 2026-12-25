import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import github from './api/github.js'

// Runs the Vercel function locally, so `npm run dev` needs no Vercel CLI.
const localApi = {
  name: 'local-api',
  configureServer: (s) => void s.middlewares.use('/api/github', github),
  configurePreviewServer: (s) => void s.middlewares.use('/api/github', github),
}

export default defineConfig(({ mode }) => {
  process.env.GITHUB_TOKEN ??= loadEnv(mode, process.cwd(), '').GITHUB_TOKEN ?? ''
  return { plugins: [react(), localApi] }
})
