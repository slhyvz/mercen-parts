import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base =
    process.env.ELECTRON_BUILD === '1' ? './' : env.VITE_BASE_PATH || '/'

  return {
    plugins: [react()],
    base,
  }
})
