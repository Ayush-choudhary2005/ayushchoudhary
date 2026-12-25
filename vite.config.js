import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import github from './api/github.js'
import readme from './api/readme.js'

// Runs the Vercel functions locally, so `npm run dev` needs no Vercel CLI.
const mount = (s) => {
  s.middlewares.use('/api/github', github)
  s.middlewares.use('/api/readme', readme)
}
const localApi = {
  name: 'local-api',
  configureServer: mount,
  configurePreviewServer: mount,
}

export default defineConfig(({ mode }) => {
  process.env.GITHUB_TOKEN ??= loadEnv(mode, process.cwd(), '').GITHUB_TOKEN ?? ''
  return { plugins: [react(), localApi] }
})
